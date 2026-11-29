import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Logo from "../logo";
import LogoutBtn from "./Logoutbtn";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);

  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add Post", slug: "/add-post", active: authStatus },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4">
        <nav className="flex h-16 items-center">
          <div className="mr-4 flex select-none items-center gap-2">
            <Logo width="44px" />
            <span className="hidden text-lg font-bold text-slate-800 sm:block">
              Mega<span className="text-indigo-600">Blog</span>
            </span>
          </div>

          <ul className="ml-auto flex items-center gap-1">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <NavLink
                    to={item.slug}
                    end={item.slug === "/"}
                    className={({ isActive }) =>
                      `rounded-full px-3 py-2 text-sm font-medium transition duration-200 sm:px-4 ${
                        isActive
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ) : null,
            )}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
