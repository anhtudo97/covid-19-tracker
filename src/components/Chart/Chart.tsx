import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { fetchDailyData } from "../../api";
import { DailyData } from "../../api/schemas";

const chartConfig = {
  confirmed: { label: "Cases", color: "#2563eb" },
  deaths: { label: "Deaths", color: "#ef4444" },
} satisfies ChartConfig;

type Metric = keyof typeof chartConfig;

const ranges = [
  { value: "30", label: "30D" },
  { value: "90", label: "90D" },
  { value: "365", label: "1Y" },
  { value: "all", label: "All" },
];

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumSignificantDigits: 5,
});
const exact = new Intl.NumberFormat("en");

// compact notation would repeat labels when the values are close together
const formatTick = (value: number) =>
  (value < 10_000_000 ? exact : compact).format(value);

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

const fullDate = (date: string) =>
  formatDate(date, { day: "numeric", month: "short", year: "numeric" });

interface ChartProps {
  country: string;
}

export const Chart = ({ country }: ChartProps) => {
  const [result, setResult] = useState<{
    country: string;
    data: DailyData[] | null;
  }>();
  const [metric, setMetric] = useState<Metric>("confirmed");
  const [range, setRange] = useState("all");

  useEffect(() => {
    let ignore = false;

    const fetchAPI = async () => {
      const data = await fetchDailyData(country);
      // a slower response for a previous country must not win
      if (!ignore) setResult({ country, data: data?.length ? data : null });
    };

    void fetchAPI();
    return () => {
      ignore = true;
    };
  }, [country]);

  // undefined while loading, null when there is nothing to show
  const history = result?.country === country ? result.data : undefined;
  const place = !country || country === "global" ? "Global" : country;
  const visible =
    range === "all" ? history : history?.slice(-Number(range) || undefined);
  const lastDate = history?.[history.length - 1]?.date;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {place}: cumulative {chartConfig[metric].label.toLowerCase()}
        </CardTitle>
        <CardDescription>
          {lastDate ? `Daily data ends ${fullDate(lastDate)}` : "Daily history"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap justify-between gap-2">
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            aria-label="Metric"
            value={metric}
            // an empty value means the active item was clicked again
            onValueChange={(value) => value && setMetric(value as Metric)}
          >
            <ToggleGroupItem value="confirmed">Cases</ToggleGroupItem>
            <ToggleGroupItem value="deaths">Deaths</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            aria-label="Time range"
            value={range}
            onValueChange={(value) => value && setRange(value)}
          >
            {ranges.map(({ value, label }) => (
              <ToggleGroupItem key={value} value={value}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        {history === undefined && <Skeleton className="h-72 w-full" />}
        {history === null && (
          <p className="flex h-72 items-center justify-center text-sm text-muted-foreground">
            No daily history available for {place}.
          </p>
        )}
        {visible && (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-72 w-full"
          >
            <AreaChart data={visible} margin={{ left: 0, right: 12 }}>
              <defs>
                <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={`var(--color-${metric})`}
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor={`var(--color-${metric})`}
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(date: string) =>
                  formatDate(
                    date,
                    range === "30" || range === "90"
                      ? { day: "numeric", month: "short" }
                      : { month: "short", year: "2-digit" },
                  )
                }
              />
              <YAxis
                width={72}
                tickLine={false}
                axisLine={false}
                domain={["auto", "auto"]}
                tickFormatter={formatTick}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    indicator="line"
                    labelFormatter={(_, payload) =>
                      fullDate(String(payload[0]?.payload?.date))
                    }
                  />
                }
              />
              <Area
                dataKey={metric}
                type="monotone"
                stroke={`var(--color-${metric})`}
                strokeWidth={2}
                fill="url(#area-fill)"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
