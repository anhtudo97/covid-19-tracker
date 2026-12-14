import * as z from "zod/mini";

export const totalsSchema = z.object({
  cases: z.number(),
  recovered: z.number(),
  deaths: z.number(),
  updated: z.number(),
});

export const countriesSchema = z.array(z.object({ country: z.string() }));

// The API keys each series by "M/D/YY"; turn it into "YYYY-MM-DD".
const toIsoDate = (key: string) => {
  const [month, day, year] = key.split("/");
  return `20${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const dateKey = z.string().check(z.regex(/^\d{1,2}\/\d{1,2}\/\d{2}$/));

export const timelineSchema = z.pipe(
  z.object({
    cases: z.record(dateKey, z.number()),
    deaths: z.record(z.string(), z.number()),
  }),
  z.transform(({ cases, deaths }) =>
    Object.entries(cases).map(([key, confirmed]) => ({
      date: toIsoDate(key),
      confirmed,
      deaths: deaths[key] ?? 0,
    })),
  ),
);

export const countryHistorySchema = z.object({ timeline: timelineSchema });

export type DailyData = z.infer<typeof timelineSchema>[number];
