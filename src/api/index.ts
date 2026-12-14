import axios from "axios";
import { CovidData, DailyData } from "../types";

const url = "https://disease.sh/v3/covid-19";

interface Totals {
  cases: number;
  recovered: number;
  deaths: number;
  updated: number;
}

interface Country {
  country: string;
}

interface Historical {
  cases: Record<string, number>;
  deaths: Record<string, number>;
}

export const fetchData = async (
  country?: string,
): Promise<CovidData | undefined> => {
  const path =
    !country || country === "global"
      ? "/all"
      : `/countries/${encodeURIComponent(country)}`;

  try {
    const { data } = await axios.get<Totals>(`${url}${path}`);
    return {
      confirmed: { value: data.cases },
      recovered: { value: data.recovered },
      deaths: { value: data.deaths },
      lastUpdate: new Date(data.updated).toISOString(),
    };
  } catch (error) {
    console.log(error);
  }
};

export const fetchDailyData = async (): Promise<DailyData[] | undefined> => {
  try {
    const { data } = await axios.get<Historical>(
      `${url}/historical/all?lastdays=all`,
    );
    return Object.keys(data.cases).map((date) => ({
      date,
      confirmed: data.cases[date],
      deaths: data.deaths[date],
    }));
  } catch (error) {
    console.log(error);
  }
};

export const fetchCountries = async (): Promise<string[] | undefined> => {
  try {
    const { data } = await axios.get<Country[]>(`${url}/countries`);
    return data.map(({ country }) => country);
  } catch (error) {
    console.log(error);
  }
};
