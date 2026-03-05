import { api } from "./api";
import { CountrysT } from "../types";

export const getAllCountries = async (): Promise<CountrysT[]> => {
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population"
    );

    if (!res.ok) throw new Error("Error fetching countries");

    const data = await res.json();

    // mapeamos solo los campos que necesitamos
    return data.map((c: any) => ({
      name: c.name.common,
      bandera: c.flags.png,
      poblacion: c.population,
    }));
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const getCountryByName = async (name: string): Promise<CountrysT> => {

  const res = await api.get(`/name/${name}`);

  const c = res.data[0];

  return {
    name: c.name.common,
    bandera: c.flags.png,
    poblacion: c.population,
    capital: c.capital?.[0] ?? "",
    subregion: c.subregion ?? "",
    lenguajes: c.languages ? Object.values(c.languages) : [],
    monedas: c.currencies ? Object.keys(c.currencies) : []
  };
};