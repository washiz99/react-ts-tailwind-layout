import logo from "../assets/react.svg";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            alt="Logo"
            className="h-11 w-auto rounded-lg object-contain"
          />
          <h1 className="text-xl font-bold">My Website</h1>
        </div>
        <nav>
          <ul className="flex space-x-6">
            <Link to="/" className="hover:text-gray-200">
              Home
            </Link>
            <Link to="/about" className="hover:text-gray-200">
              About
            </Link>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
