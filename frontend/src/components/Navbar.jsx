import { Book, Plus } from "lucide-react";
import { Link } from "react-router";
const Navbar = () => {
  return (
    <header className="flex items-center justify-between px-5 pt-4 bg-[#FFFFFF] py-4">
      <h1 className=" flex items-center text-2xl font-semibold">
        <Book />
        NotePad
      </h1>
      <Link to={"/create-note"}>
        <button className="flex items-center gap-3 justify-center px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] transition-all text-white ">
          <Plus /> Add
        </button>
      </Link>
    </header>
  );
};

export default Navbar;
