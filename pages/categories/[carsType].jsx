import { useRouter } from "next/router";
import carsData from "@/data/carData";
import CarsCard from "@/components/module/CarsCard";
const CarsType = () => {
  const router = useRouter();
  const { carsType } = router.query;

  const filteredCars = carsData.filter((car) => car.category === carsType);
  return (
    <div className="container flex flex-col justify-center items-center m-auto gap-6">
      <div className=" w-full">
        <button
          className="bg-amber-200 py-2 px-5 rounded-lg shadow-lg cursor-pointer hover:bg-amber-300 transition-colors duration-200 flex justify-center items-center gap-2"
          onClick={() => router.back()}
        >
          <ion-icon name="arrow-back-sharp"></ion-icon> Back
        </button>
      </div>

      <div className="flex justify-center items-center  gap-6">
        {" "}
        {filteredCars.map((car) => (
          <CarsCard {...car} />
        ))}
      </div>
    </div>
  );
};

export default CarsType;
