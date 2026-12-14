import CountUp from "react-countup";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { CovidData } from "../../types";

interface CardsProps {
  data: CovidData;
}

export const Cards = ({
  data: { confirmed, recovered, deaths, lastUpdate },
}: CardsProps) => {
  if (!confirmed || !recovered || !deaths) {
    return (
      <div className="my-12 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  const updated = new Date(lastUpdate ?? "").toDateString();
  const items = [
    {
      title: "Infected",
      value: confirmed.value,
      description: "Number of active cases of COVID-19",
      border: "border-b-[10px] border-b-blue-600/50",
    },
    {
      title: "Recovered",
      value: recovered.value,
      description: "Number of recoveries from COVID-19",
      border: "border-b-[10px] border-b-green-500/50",
    },
    {
      title: "Deaths",
      value: deaths.value,
      description: "Number of deaths caused by COVID-19",
      border: "border-b-[10px] border-b-red-500/50",
    },
  ];

  return (
    <div className="my-12 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
      {items.map(({ title, value, description, border }) => (
        <Card key={title} className={cn("gap-2 text-center", border)}>
          <CardHeader>
            <CardDescription>{title}</CardDescription>
            <CardTitle className="text-2xl">
              <CountUp start={0} end={value} duration={2.5} separator="," />
            </CardTitle>
            <CardDescription>{updated}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">{description}</CardContent>
        </Card>
      ))}
    </div>
  );
};
