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
    <div className="mx-[10%] flex flex-col items-center justify-center sm:mx-0">
      <img
        className="mt-12 w-full max-w-[370px] object-cover"
        src={image}
        alt="COVID-19"
      />
      <Cards data={data} />
      <CountryPicker handleCountryChange={handleCountryChange} />
      <Chart data={data} country={country} />
    </div>
  );
};

export default App;
