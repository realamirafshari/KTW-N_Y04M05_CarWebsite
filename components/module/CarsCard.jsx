import Link from "next/link";
import React from "react";

const CarsCard = (props) => {
  const { distance, id, image, location, name, price, year } = props;
  return (
    <Link href={`/cars/${id}`}>
      <div className=" flex flex-col gap-3 w-70 h-80  bg-white p-4 rounded-3xl shadow-lg border border-gray-400 hover:scale-106 transition-all duration-300">
        <section className="w-full rounded-lg overflow-hidden ">
          <img src={image} />
        </section>

        <div>
          <h1 className="text-lg font-bold">{name}</h1>
          <h1>
            {year} . {distance}Km
          </h1>
        </div>

        <section className=" flex justify-between items-center*:inline-flex *:justify-center *:items-center ">
          <span className="w-20 bg-green-500 flex justify-center items-center py-1 rounded-lg text-white">
            $ {price}
          </span>
          <span>
            {location} <ion-icon name="location-sharp"></ion-icon>
          </span>
        </section>
      </div>
    </Link>
  );
};

export default CarsCard;
