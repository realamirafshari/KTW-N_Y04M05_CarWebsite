import { useRouter } from "next/router";

const Categories = () => {
  const router = useRouter();
  const goToCategorieaPath = (type) => {
    router.push(`/categories/${type}`);
  };

  return (
    <div className="container m-auto flex flex-col justify-center items-center gap-7">
      <div className=" flex gap-7  *:p-2 *:px-8 *:bg-amber-700 *:rounded-lg *:text-white *:cursor-pointer">
        <button onClick={() => goToCategorieaPath("sedan")}>Sedan</button>
        <button onClick={() => goToCategorieaPath("suv")}>Suv</button>
        <button onClick={() => goToCategorieaPath("hatchback")}>
          HatchBack
        </button>
        <button onClick={() => goToCategorieaPath("sport")}>Sport</button>
      </div>
      <button
        onClick={() => router.push("/cars")}
        className="w-100 bg-red-300 text-white py-2 rounded-lg hover:bg-red-400 transition-colors duration-300 cursor-pointer"
      >
        Show All Cars
      </button>
    </div>
  );
};

export default Categories;
