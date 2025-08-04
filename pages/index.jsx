import CarsPage from "@/components/CarsPage";
import carsData from "../data/carData";
import React from "react";

const index = () => {
  const introCars = carsData.slice(0, 4);
  return (
    <div className="h-screen">
      <CarsPage data={introCars} />
    </div>
  );
};

export default index;
