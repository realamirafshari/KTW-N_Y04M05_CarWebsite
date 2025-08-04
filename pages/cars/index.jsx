import CarsPage from "../../components/CarsPage";
import carsData from "../../data/carData";

const CarsIndex = () => {
  return (
    <div>
      <CarsPage data={carsData} />
    </div>
  );
};

export default CarsIndex;
