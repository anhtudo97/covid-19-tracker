import { useState, useEffect } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchCountries } from "../../api";

interface CountryPickerProps {
  handleCountryChange: (country: string) => void;
}

export const CountryPicker = ({ handleCountryChange }: CountryPickerProps) => {
  const [fetchedCountries, setFetchedCountries] = useState<string[]>([]);

  useEffect(() => {
    const fetchAPI = async () => {
      setFetchedCountries((await fetchCountries()) ?? []);
    };

    void fetchAPI();
  }, [setFetchedCountries]);

  return (
    <div className="mb-8 w-full max-w-xs">
      <Select defaultValue="global" onValueChange={handleCountryChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Global" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="global">Global</SelectItem>
          {fetchedCountries.map((country) => (
            <SelectItem value={country} key={country}>
              {country}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
