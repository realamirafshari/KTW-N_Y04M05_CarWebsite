import carsData from "@/data/carData";
import { useRouter } from "next/router";

const CarDetails = () => {
  const router = useRouter();
  const { carId } = router.query;

  const carDetails = carsData[carId - 1];
  const {
    category,
    description,
    distance,
    id,
    image,
    location,
    model,
    name,
    price,
    year,
  } = carDetails;
  return (
    <div className="container m-auto w-200 mt-10 mb-10 flex flex-col gap-6">
      <img src={image} className="rounded-3xl" />

      <div className="bg-gray-200 py-3 rounded-2xl">
        <section className="flex justify-between p-3 px-8 ">
          <h1>
            <ion-icon name="cog-sharp"></ion-icon> Compani :{" "}
          </h1>
          <h1 className="font-bold">{name} </h1>
        </section>
        <section className="flex justify-between p-3 px-8  ">
          <h1>
            <ion-icon name="pricetag-sharp"></ion-icon> Model :{" "}
          </h1>
          <h1 className="font-bold">{model} </h1>
        </section>

        <section className="flex justify-between p-3 px-8  ">
          <h1>
            <ion-icon name="calendar-clear-sharp"></ion-icon> First Registration
            :{" "}
          </h1>
          <h1 className="font-bold">{year} </h1>
        </section>

        <section className="flex justify-between p-3 px-8  ">
          <h1>
            <ion-icon name="calendar-clear-sharp"></ion-icon> Km/s Driven :{" "}
          </h1>
          <h1 className="font-bold">{distance} </h1>
        </section>
      </div>

      <div className="bg-gray-200 py-3 rounded-2xl">
        <section className="flex justify-between p-3 px-8 ">
          <h1>
            <ion-icon name="location"></ion-icon> Location :{" "}
          </h1>
          <h1 className="font-bold">{location} </h1>
        </section>
      </div>

      <div className="bg-gray-200 p-6 rounded-2xl">
        <h1 className="font-bold text-2xl mb-3">Extra Information :</h1>
        <p>{description}</p>
      </div>

      <div className="bg-gray-200 py-3 rounded-2xl">
        <section className="flex justify-between p-3 px-8 ">
          <h1>
            <ion-icon name="cash-sharp"></ion-icon> Price :{" "}
          </h1>
          <h1 className="font-bold">{price} </h1>
        </section>
      </div>
      <button className="bg-red-300 py-3 rounded-lg">Buy</button>
    </div>
  );
};

export default CarDetails;
