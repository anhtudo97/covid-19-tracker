import { useState, useEffect } from "react";
import { NativeSelect, FormControl } from "@material-ui/core";

import styles from "./CountryPicker.module.css";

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

    fetchAPI();
  }, [setFetchedCountries]);

  return (
    <FormControl className={styles.formControl}>
      <NativeSelect
        defaultValue=""
        onChange={(e) => handleCountryChange(e.target.value)}
      >
        <option value="global">Global</option>
        {fetchedCountries.map((country, index) => (
          <option value={country} key={index}>
            {country}
          </option>
        ))}
      </NativeSelect>
    </FormControl>
  );
};
