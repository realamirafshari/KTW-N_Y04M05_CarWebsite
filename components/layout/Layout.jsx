import Categories from "../module/Categories";
import SearchPrice from "../module/SearchPrice";

const Layout = ({ children }) => {
  return (
    <div>
      <header className="bg-red-400 h-16 mb-10 flex justify-center items-center text-2xl font-bold">
        <h3>Konjed Car WebSite</h3>
      </header>
      <SearchPrice/>
      <Categories />

      <div>{children}</div>

      <footer className="bg-blue-400 text-white h-12 mt-10 flex justify-center items-center text-xl ">
        <h3>1404</h3>
      </footer>
    </div>
  );
};

export default Layout;
