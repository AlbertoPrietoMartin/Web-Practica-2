import { api } from "./api";
import { CountrysT } from "../types";

export const getAllCountries = async () => {
  const res = await api.get(`all?fields=name,flags,population`);

  return res.data.map((c:any) => ({
    name: c.name.common,
    bandera: c.flags.png,
    poblacion: c.population
  }));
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