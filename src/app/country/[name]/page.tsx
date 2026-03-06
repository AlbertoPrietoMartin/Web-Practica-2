'use client';   

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CountrysT } from "@/app/types";
import { getCountryByName } from "@/app/api/search";
import { useRouter } from "next/navigation";
import { api } from "@/app/api/api";

const countrysPorName = () =>{
    
    const router = useRouter();
    const {name} = useParams();
    const [country, setCountry] = useState<CountrysT|null>(null);
    
    useEffect(() => {
        if (!name) return;

        getCountryByName(name as string).then((res) => {
            setCountry(res);
        });   
    },[name]);

  return (
    <>
    <div className="app">
        <p onClick={()=>{
            router.push('../');
        }}><strong>HOME</strong></p>  

      {country && (
        <>
          <div className="mainContainer">
          <img src={country.bandera} />

          <div className="countryDataContainer">          
          <h2><strong>Nombre: </strong>{country.name}</h2>
          <h2><strong>Poblacion: </strong>{country.poblacion}</h2>
          <h2><strong>Capital: </strong>{country.capital}</h2>
          <h2><strong>Subregion: </strong>{country.subregion}</h2>
          <h2><strong>Lenguajes: </strong>{country.lenguajes.join(", ")}</h2>
          <h2><strong>Monedas: </strong>{country.monedas.join(", ")}</h2>
            
            </div>
          </div>
        </>  
      )}
      </div>
    </>  
  );
};

export default countrysPorName;