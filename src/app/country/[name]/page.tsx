"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { CountrysT } from "@/app/types";

const CountryPage = () => {

  const { name } = useParams(); 
  const router = useRouter();
  const [country, setCountry] = useState<CountrysT | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!name) return;

    const fetchCountry = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${(name)}`
        );

        if (!res.ok) throw new Error("País no encontrado");

        const data = await res.json();
        const c = data[0];

        setCountry({
          name: c.name.common,
          bandera: c.flags.png,
          poblacion: c.population,
          capital: c.capital?.[0] ?? "",
          subregion: c.subregion ?? "",
          lenguajes: c.languages ? Object.values(c.languages) : [],
          monedas: c.currencies ? Object.keys(c.currencies) : [],
        });
      } catch (err) {
        console.error(err);
        setError("País no encontrado");
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [name]);

  if (loading) return <p>Loading country...</p>;
  if (error) return <p>{error}</p>;
  if (!country) return <p>País no encontrado</p>;

  return (
    <div className="app">
      <button onClick={() =>
         router.push("../")
        }>HOME</button>

      <h1>{country.name}</h1>
      <img src={country.bandera} width={200} alt={country.name} />

      <p><strong>Población:</strong> {country.poblacion}</p>
      <p><strong>Capital:</strong> {country.capital}</p>
      <p><strong>Subregión:</strong> {country.subregion}</p>
      <p><strong>Lenguajes:</strong> {country.lenguajes.join(", ")}</p>
      <p><strong>Monedas:</strong> {country.monedas.join(", ")}</p>
    </div>
  );
};

export default CountryPage;