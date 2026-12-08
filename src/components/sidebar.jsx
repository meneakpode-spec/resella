
import { NavLink } from "react-router-dom";
import {
  House,
  Store,
  ClipboardList,
  Repeat,
  PlusCircle,
  Heart,
  ShoppingCart,
  UserRound,
  LogIn
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function Sidebar() {
  const links = [
    { name: "Home", path: "/", icon: House, end: true },
    { name: "Marketplace", path: "/marketplace", icon: Store },
    { name: "Wanted Board", path: "/wanted", icon: ClipboardList },
    { name: "Swap It", path: "/swap", icon: Repeat },
    { name: "Sell Product", path: "/sell", icon: PlusCircle },
    { name: "Favourites", path: "/favourites", icon: Heart },
    { name: "Shopping Cart", path: "/cart", icon: ShoppingCart },
    { name: "My Account", path: "/account", icon: UserRound }
  ];

  return (
    <aside className="sidebar">
      <NavLink to="/" className="sidebar-brand">
        <span className="brand-mark">R</span>
        <span>Resella<span className="brand-dot">.</span></span>
      </NavLink>

      <p className="sidebar-label">MENU</p>

      <nav className="sidebar-links">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                isActive ? "side-link active" : "side-link"
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p className="sidebar-label">APPEARANCE</p>
        <ThemeToggle />

        <NavLink to="/login" className="side-link">
          <LogIn size={19} />
          <span>Sign in</span>
        </NavLink>

        <div className="sidebar-tagline">
          <strong>Your campus.</strong>
          <span>Your marketplace.</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
