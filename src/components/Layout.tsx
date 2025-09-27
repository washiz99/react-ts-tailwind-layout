import logo from "../assets/react.svg";
import { Link } from "react-router-dom";
import { Home, Info, Settings, Menu, ChevronRight } from "lucide-react";
import { useState } from "react";

function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { icon: <Home size={32} />, label: "Home", path: "/" },
    { icon: <Settings size={32} />, label: "Settings", path: "/settings" },
    { icon: <Info size={32} />, label: "About", path: "/about" },
  ];

  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto] grid-cols-[auto_1fr]">
      {/* Header */}
      <header className="col-span-2 bg-gray-800 text-white p-2">
        <div className="max-w-6xl mx-16 flex justify-between items-center p-4">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="h-8 w-auto rounded-lg object-contain" />
            <h1 className="text-xl font-bold">My Website</h1>
          </div>
        </div>
      </header>

      {/* Navi */}
      <aside className={`h-full ${isOpen ? "w-64" : "w-16"}`}>
        <div className="flex flex-col h-full bg-gray-200">
          <button onClick={() => setIsOpen(!isOpen)} className="items-center p-3 mt-2 rounded-lg transition">
            {isOpen ? <Menu size={32} /> : <ChevronRight size={32} />}
          </button>

          <ul className="space-y-2 mt-3 flex-1">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 pt-4 pl-3 transition-all duration-300 ease-in-out overflow-hidden"
              >
                {item.icon}
                <div className="">{isOpen && <Link to={item.path}>{item.label}</Link>}</div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Contents */}
      <main className="">{children}</main>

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
