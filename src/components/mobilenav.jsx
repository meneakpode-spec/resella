
import { NavLink } from "react-router-dom";
import {
  House,
  Store,
  ClipboardList,
  PlusCircle,
  UserRound
} from "lucide-react";

function MobileNav() {
  const links = [
    { name: "Home", path: "/", icon: House, end: true },
    { name: "Explore", path: "/marketplace", icon: Store },
    { name: "Wanted", path: "/wanted", icon: ClipboardList },
    { name: "Sell", path: "/sell", icon: PlusCircle },
    { name: "Account", path: "/account", icon: UserRound }
  ];

  return (
    <nav className="mobile-bottom-nav">
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "mobile-nav-link active" : "mobile-nav-link"
            }
          >
            <Icon size={21} />
            <span>{link.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default MobileNav;
