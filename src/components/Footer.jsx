import { Link } from "react-router-dom";
import Logo from "./logo";

const exploreLinks = [
  { name: "Home", to: "/" },
  { name: "All Posts", to: "/all-posts" },
  { name: "Add Post", to: "/add-post" },
];

const accountLinks = [
  { name: "Login", to: "/login" },
  { name: "Signup", to: "/signup" },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              to={link.to}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="inline-flex select-none items-center gap-2">
              <Logo width="44px" />
              <span className="text-lg font-bold text-white">
                Mega<span className="text-indigo-400">Blog</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-slate-400">
              A place to write, share and discover stories.
            </p>
          </div>
          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Account" links={accountLinks} />
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">
          &copy; {new Date().getFullYear()} MegaBlog. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
