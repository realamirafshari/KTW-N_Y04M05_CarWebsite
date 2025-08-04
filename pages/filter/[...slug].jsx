import { useRouter } from "next/router";
import CarsCard from "@/components/module/CarsCard";

import carsData from "@/data/carData";

const FilteredCar = () => {
  const router = useRouter();
  const [min, max] = router.query.slug || [];
  const filteredCars = carsData.filter(
    (car) => car.price > min && car.price < max
  );

  return (
    <div>
      <div className=" container flex-wrap m-auto mt-12 flex justify-center items-center  gap-6">
        {" "}
        {filteredCars.map((car) => (
          <CarsCard key={car.id} {...car} />
        ))}
      </div>
    </div>
  );
};

export default FilteredCar;
