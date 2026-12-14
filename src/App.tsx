import { useEffect, useState } from "react";

import { Cards, Chart, CountryPicker } from "./components";

import { fetchData } from "./api";
import { CovidData } from "./types";
import image from "./images/image.png";

const App = () => {
  const [data, setData] = useState<CovidData>({});
  const [country, setCountry] = useState("");

  useEffect(() => {
    const fetchAPI = async () => {
      setData((await fetchData()) ?? {});
    };

    void fetchAPI();
  }, []);

  const handleCountryChange = async (country: string) => {
    // fetch data
    const fetchedData = await fetchData(country);
    // set the state
    setData(fetchedData ?? {});
    setCountry(country);
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-12">
      <img
        className="mt-12 w-full max-w-[370px] object-cover"
        src={image}
        alt="COVID-19"
      />
      <Cards data={data} />
      <CountryPicker handleCountryChange={handleCountryChange} />
      <Chart country={country} />
    </div>
  );
};

export default App;
