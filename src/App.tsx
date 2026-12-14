import { Component } from "react";

import { Cards, Chart, CountryPicker } from "./components";
import styles from "./App.module.css";

import { fetchData } from "./api";
import { CovidData } from "./types";
import image from "./images/image.png";
interface AppState {
  data: CovidData;
  country: string;
}

export default class App extends Component<{}, AppState> {
  state: AppState = {
    data: {},
    country: "",
  };
  async componentDidMount() {
    const fetchedData = await fetchData();
    this.setState({ data: fetchedData ?? {} });
  }
  handleCountryChange = async (country: string) => {
    // fetch data
    const data = await fetchData(country);
    // set the state
    this.setState({ data: data ?? {}, country });
  };
  render() {
    const { data, country } = this.state;
    return (
      <div className={styles.container}>
        <img className={styles.image} src={image} alt="COVID-19" />
        <Cards data={data} />
        <CountryPicker handleCountryChange={this.handleCountryChange} />
        <Chart data={data} country={country} />
      </div>
    );
  }
}
