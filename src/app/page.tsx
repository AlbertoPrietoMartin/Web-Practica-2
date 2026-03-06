"use client";

import { useEffect, useState } from "react";
import { CountrysT } from "./types";
import { Country } from "./components/Country";
import { getAllCountries, getCountryByName } from "./api/search";
import { useRouter } from "next/navigation";

const App=()=> {

  const [countries, setCountries] = useState<CountrysT[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const router = useRouter();

  // cargar todos los países al inicio
  useEffect(() => {

    const fetchCountries = async () => {

      try {

        const res = await getAllCountries();
        setCountries(res);

      } catch (err) {

        console.error(err);
        setError("Error al obtener los países");

      } finally {

        setLoading(false);

      }
  };

  fetchCountries();

}, []);

  // buscar país por nombre
  const handleSearch = async () => {

    setLoading(true);

    try {

      const country = await getCountryByName(search);
      setCountries([country]);

    } catch {

      setError("País no encontrado");
      setCountries([]);

    } finally {

      setLoading(false);

    }
  };

  if (loading) return <p>Loading countries...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="app">

      <h1>Countries: </h1>

      <input
        type="text"
        placeholder="Buscar país..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Buscar
      </button>

      <button onClick={() =>
         router.push("../")
        }>HOME</button>

      <div className="countries">

        {countries?.map((c) => (
          <Country key={c.name} country={c} />
        ))}

      </div>

    </div>
  );
}

export default App;