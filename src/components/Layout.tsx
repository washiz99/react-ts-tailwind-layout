import logo from "../assets/react.svg";
import { Link } from "react-router-dom";
import { Home, Info, Settings, Menu, ChevronRight, Calculator } from "lucide-react";
import { useState } from "react";

function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { icon: <Home size={32} />, label: "Home", path: "/" },
    { icon: <Settings size={32} />, label: "Settings", path: "/settings" },
    { icon: <Info size={32} />, label: "About", path: "/about" },
    { icon: <Calculator size={32} />, label: "Calculator", path: "/calculator" },
  ];

  return (
    <div className="grid grid-rows-[auto_1fr_auto] grid-cols-[auto_1fr] min-h-[100lvh]">
      {/* Header */}
      <header className="col-span-2 bg-gray-800 text-white">
        <div className="max-w-6xl mx-16 flex justify-between items-center p-4">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="h-10 w-auto rounded-lg object-contain" />
            <h1 className="text-xl font-bold">My Website</h1>
          </div>
        </div>
      </header>

      {/* Navi */}
      <aside className={`${isOpen ? "w-64" : "w-12"}`}>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <Menu size={32} /> : <ChevronRight size={32} />}
        </button>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link to={item.path} className="flex items-center p-2 gap-3">
                {item.icon}
                {isOpen && item.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Contents */}
      <main className="border-l-1 border-gray-400">{children}</main>

      {/* Footer */}
      <footer className="col-span-2 bg-gray-800 text-gray-300">
        <div className="max-w-6xl mx-auto p-4 text-center">
          <p>&copy; All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
