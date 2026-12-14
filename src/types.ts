export interface Stat {
  value: number;
  detail?: string;
}

export interface CovidData {
  confirmed?: Stat;
  recovered?: Stat;
  deaths?: Stat;
  lastUpdate?: string;
}
