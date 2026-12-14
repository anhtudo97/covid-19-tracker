import { useEffect, useState } from "react";

import { Cards, Chart, CountryPicker } from "./components";
import styles from "./App.module.css";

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

    fetchAPI();
  }, []);

  const handleCountryChange = async (country: string) => {
    // fetch data
    const fetchedData = await fetchData(country);
    // set the state
    setData(fetchedData ?? {});
    setCountry(country);
  };

  return (
    <div className={styles.container}>
      <img className={styles.image} src={image} alt="COVID-19" />
      <Cards data={data} />
      <CountryPicker handleCountryChange={handleCountryChange} />
      <Chart data={data} country={country} />
    </div>
  );
};

export default App;
