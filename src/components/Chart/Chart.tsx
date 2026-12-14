import { useState, useEffect } from "react";
import { fetchDailyData } from "../../api";

import { Line, Bar } from "react-chartjs-2";

import { CovidData, DailyData } from "../../types";

interface ChartProps {
  data: CovidData;
  country: string;
}

export const Chart = ({
  data: { confirmed, recovered, deaths },
  country,
}: ChartProps) => {
  const [dailyData, setDailyData] = useState<DailyData[]>([]);

  useEffect(() => {
    const fetchAPI = async () => {
      setDailyData((await fetchDailyData()) ?? []);
    };

    void fetchAPI();
  }, []);

  const lineChart = dailyData.length ? (
    <figure className="w-full">
      <Line
        data={{
          labels: dailyData.map(({ date }) => date),
          datasets: [
            {
              data: dailyData.map(({ confirmed }) => confirmed),
              label: "Infected",
              borderColor: "#3333ff",
              fill: true,
            },
            {
              data: dailyData.map(({ deaths }) => deaths),
              label: "Deaths",
              borderColor: "red",
              backgroundColor: "rgba(255,0,0,0.5)",
              fill: true,
            },
          ],
        }}
      />
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        Daily data ends 9 March 2023
      </figcaption>
    </figure>
  ) : null;

  const barChart =
    confirmed && recovered && deaths ? (
      <Bar
        data={{
          labels: ["Infected", "Recovered", "Deaths"],
          datasets: [
            {
              label: "People",
              backgroundColor: [
                "rgba(0, 0, 255, 0.5)",
                "rgba(0, 255, 0, 0.5)",
                "rgba(255, 0, 0, 0.5)",
              ],
              data: [confirmed.value, recovered.value, deaths.value],
            },
          ],
        }}
        options={{
          legend: { display: false },
          title: { display: true, text: `Current state in ${country}` },
        }}
      />
    ) : null;

  return (
    <div className="flex w-full justify-items-center md:w-[85%]">
      {country && country !== "global" ? barChart : lineChart}
    </div>
  );
};
