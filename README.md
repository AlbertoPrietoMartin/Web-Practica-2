//README

//para empezar he instalado el next para nuestro proyecto mediante un npx //npx create-next-app@latest WebPr2 // añadiendo su version con trypescript y react para poder trabajar como en clase

//mediante este comando: npm install axios //descargaremos axios y sus librearias para poder usar el api dada

//he decidido reutilizar pequeñas partes del codigo de mi web de cockteles con la api de thecocktailsdb(adjunto repo): https://github.com/AlbertoPrietoMartin/Web-Cocktails

//debido a los similar que era la practica a la web que se nos mando imitar en clase de cockteles

//en la carpeta types he metido los objetos que seran los paises en si, con su respectivo index.ts para exportarlo y usarlo en otra parte del codigo

//en el api.ts esta todo lo del acceso a la api de manera simple, con la respectiva url de la api de los pasies que se nos ha dado

//en mi index.css he reutilizado pequeñas partes del css de el repo anteriormente nombrado.

//en search.ts primero importo api, que uso para hacer las peticiones, y el tipo CountrysT, luego hago getAllCountries, que es una función asíncrona donde pido a la api todos los países pero solo algunos campos (nombre, bandera y población), y cuando recibo la respuesta recorro los datos con map para devolver un array con objetos más simples que solo tienen name, bandera y poblacion. después creo getCountryByName, otra función asíncrona que recibe el nombre de un país, hace una petición a la API con ese nombre, toma el primer resultado de la respuesta y devuelve un objeto con varios datos del país como nombre, bandera, población, capital, subregión, lenguajes y monedas, usando operadores como ?. y ?? cuando es ppsible que haya varios o no haya

//En index,tsx de components/Country creo un componente llamado Country que sirve para mostrar la información básica de un país. importo el tipo CountrysT y Link de Next El componente recibe un country como propiedad y con esos datos muestro su información: pongo la bandera en una imagen que, al hacer clic, lleva a la página de ese país (/country/nombre), también muestro el nombre como título que también es un enlace a esa misma página, y debajo enseño la población del país dentro de un párrafo

//En page.tsx de country/name creo un componente de cliente que muestra la información completa de un país según su nombre en la URL. Primero importo useParams, useEffect, useState y useRouter, además del tipo CountrysT y la función getCountryByName. Dentro del componente obtengo el nombre del país desde la URL con useParams, creo un estado llamado country para guardar los datos del país y uso useEffect para que, cuando haya un nombre, se llame a getCountryByName y se guarden los datos recibidos en el estado. en el return muestro una palabra HOME que al hacer clic usa router.push('../') para volver a la página principal, y si el país ya está cargado (country &&) enseño su información: la bandera, el nombre, la población, la capital, la subregión, los lenguajes (unidos con comas) y las monedas.

//En page.tsx primero importo toda la chicha necesaria para mi pagina principal. creo varios estados: countries para guardar la lista de países, loading para saber si están cargando, error para guardar errores y search para el texto que escribe el usuario. Cuando la página se carga uso useEffect para llamar a getAllCountries y guardar todos los países en el estado. también creo handleSearch, que se ejecuta al pulsar Buscar: intenta buscar un país por nombre con getCountryByName y si lo encuentra reemplaza la lista por ese país, y si no, muestra un error. Mientras carga muestro “Loading countries…” y si hay error lo enseño en pantalla. en el return muestro un input para escribir el país, un botón Buscar, otro botón HOME que usa router.push("../") para volver atrás, y debajo recorro el array de países con map para mostrar cada uno usando el componente Country.

//para ejecutar el proyecto tendremos que hacer un npm run dev metidos en la carpeta WebPr2 
//tras esto se ejecutara el menu de next y al darle cntr + url de host local. se abrira la web en local en nuestro navegador

//dentro veras el css con estetica de mapa antiguo o pirata que he hecho

//los paises en filas de tres paises por fila la barra de busqueda y el boton home para volver en caso de q abandones la pagina

//se muestra de cada pais la info pedida (bandera, nombre y poblacion)

//y al clickar a una de las tarjetas te llevara a una pagina individual con la url pedida y con la info restante tambien en pantalla (subregion, capital, lenguajes hablados en ese pais y sus monedas)

//el boton de home para volver a la pagina principal y volver a empezar

//tambien se puede buscar paises mediante texto en la barra de busqueda, aqui tuve mi primer problema porq dado que la api al tener diferentes endpoints q la de cockteles al buscar en la barra solo te salia un pais y no todos los que cuadren con el texto q llevas escrito

//tras plantearlo un rato te pregunte como resolver en problema y me dijiste que no me preocupara que podia ser problemas de gestion de llamadas de la api y q simplemente es asi

//al buscar el pais q buscas con su nombre te sale su informacion como en la principal pero a solas y sin estar en su pagina individual, dejandote acceder a ella si clickas en ella

//como ya he dicho uno de mis mayores problemas ha sido con los diferentes endpoints de la api, dado que al reutilizar parte de codigo, no valia del todo el planteamiento del codigo de la de los cockteles para esta. tras invesitar en la pagina los diferentes end points me di cuenta de q podia acceder a la info q queria mediante esta url: all?fields=name,flags,population

//con los campos que queria mostrar en la principal de cada una, con la individual ya ha sido mas facil porq se accedia mediante al nombre, algo parecido a la de los cockteles que era por id (almenos como yo la habia planteado)


//este seria mi readme hasta ahora :>