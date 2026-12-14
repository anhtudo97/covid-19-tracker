import { CovidData } from "../types";
import {
  countriesSchema,
  countryHistorySchema,
  DailyData,
  timelineSchema,
  totalsSchema,
} from "./schemas";

const url = "https://disease.sh/v3/covid-19";

const isGlobal = (country?: string): country is undefined | "" | "global" =>
  !country || country === "global";

const get = async (path: string): Promise<unknown> => {
  const response = await fetch(`${url}${path}`);
  // unlike axios, fetch does not reject on an HTTP error status
  if (!response.ok) throw new Error(`${response.status} ${path}`);
  return response.json();
};

export const fetchData = async (
  country?: string,
): Promise<CovidData | undefined> => {
  const path = isGlobal(country)
    ? "/all"
    : `/countries/${encodeURIComponent(country)}`;

  try {
    const totals = totalsSchema.parse(await get(path));
    return {
      confirmed: { value: totals.cases },
      recovered: { value: totals.recovered },
      deaths: { value: totals.deaths },
      lastUpdate: new Date(totals.updated).toISOString(),
    };
  } catch (error) {
    console.log(error);
  }
};

export const fetchDailyData = async (
  country?: string,
): Promise<DailyData[] | undefined> => {
  try {
    if (isGlobal(country)) {
      return timelineSchema.parse(await get("/historical/all?lastdays=all"));
    }

    const path = `/historical/${encodeURIComponent(country)}?lastdays=all`;
    return countryHistorySchema.parse(await get(path)).timeline;
  } catch (error) {
    console.log(error);
  }
};

export const fetchCountries = async (): Promise<string[] | undefined> => {
  try {
    const countries = countriesSchema.parse(await get("/countries"));
    return countries.map(({ country }) => country);
  } catch (error) {
    console.log(error);
  }
};
