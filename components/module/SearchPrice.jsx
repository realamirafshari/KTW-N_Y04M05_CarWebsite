import { useRouter } from "next/router";
import React, { useState } from "react";

const SearchPrice = () => {
  const router = useRouter();
  const [price, setPrice] = useState({
    minPrice: "",
    maxPrice: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPrice((prevPrice) => ({ ...prevPrice, [name]: value }));
  };

  const goToFilteredPage = () => {
    router.push(`/filter/${price.minPrice}/${price.maxPrice}`);
  };
  return (
    <div className="container m-auto flex justify-center gap-4 items-center mb-8 ">
      <div className="*:border *:border-amber-700 *:outline-none *:p-2 *:px-4 *:rounded-lg flex gap-3">
        <input
          type="text"
          value={price.minPrice}
          name="minPrice"
          onChange={handleChange}
          placeholder="Enter min-price"
        />
        <input
          type="text"
          value={price.maxPrice}
          name="maxPrice"
          onChange={handleChange}
          placeholder="Enter max-price"
        />
      </div>
      <button
        className="flex gap-7  p-2 px-8 bg-amber-700 rounded-lg cursor-pointer text-white"
        onClick={goToFilteredPage}
      >
        Search Car
      </button>
    </div>
  );
};

export default SearchPrice;
