import { lazy, Suspense, useEffect, useState } from "react";

import { Cards, CountryPicker } from "./components";
import { Skeleton } from "@/components/ui/skeleton";

import { fetchData } from "./api";
import { CovidData } from "./types";
import image from "./images/image.png";

// the charting library is large, so it loads after the rest of the page
const Chart = lazy(async () => {
  const { Chart } = await import("./components/Chart/Chart");
  return { default: Chart };
});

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
      <Suspense fallback={<Skeleton className="h-[28rem] w-full rounded-xl" />}>
        <Chart country={country} />
      </Suspense>
    </div>
  );
};

export default App;
