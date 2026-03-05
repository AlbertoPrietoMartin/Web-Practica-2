"use client";

import type { CountrysT } from "@/app/types";
import Link from "next/link";

export const Country = ({ country }: { country: CountrysT }) => {

  return (
    <div className="mainContainer">

      <Link href={`/country/${country.name}`}>
        <img
          src={country.bandera}
          alt={country.name}
          style={{ cursor: "pointer" }}
        />
      </Link>

      <Link href={`/country/${country.name}`}>
        <h2 style={{ cursor: "pointer" }}>
          {country.name}
        </h2>
      </Link>

      <p>
        <strong>Poblacion: </strong> {country.poblacion}
      </p>

    </div>
  );
};