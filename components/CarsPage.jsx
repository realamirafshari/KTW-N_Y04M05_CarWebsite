import CarsCard from "./module/CarsCard";

const CarsPage = ({ data }) => {
  return (
    <div className="container flex gap-6 justify-center m-auto flex-wrap mt-8 mb-8  px-12">
      <div className="flex gap-6 justify-center m-auto flex-wrap mt-8 mb-8  px-12">
        {data.map((item) => (
          <CarsCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default CarsPage;
