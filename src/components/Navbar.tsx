import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

type NavItem = { to: string | null; section: string; label: string };
const navLinks: NavItem[] = [
  { to: "/", section: "hero", label: "Home" },
  { to: "/about", section: "about-section", label: "About" },
  { to: "/energy", section: "energy-section", label: "Energy Division" },
  { to: "/agro", section: "agro-section", label: "Agro Exports" },
  { to: null, section: "contact-section", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: active section on homepage
  useEffect(() => {
    if (location.pathname !== "/") return;
    const ids = navLinks.map((l) => l.section);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [location.pathname]);

  const isActive = (item: NavItem) => {
    if (location.pathname === "/") return activeSection === item.section;
    return item.to !== null && item.to !== "/" && location.pathname.startsWith(item.to);
  };

  const handleClick = (item: NavItem) => {
    setMobileOpen(false);
    // Contact: scroll to section on home (no separate page)
    if (item.to === null) {
      if (location.pathname === "/") {
        document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        sessionStorage.setItem("home_scroll_target", item.section);
        navigate("/");
      }
      return;
    }
    // Home: clear saved scroll so we land at top
    if (item.to === "/") {
      if (location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        sessionStorage.removeItem("home_scroll_y");
        sessionStorage.removeItem("home_scroll_target");
        navigate("/");
      }
      return;
    }
    // Sub-pages: ScrollMemory saves the current home scroll on route change.
    navigate(item.to);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/20 py-3"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between">
        <button onClick={() => handleClick(navLinks[0])} className="flex items-center gap-2">
          <span className="font-display text-xl font-bold text-foreground">
            Prashasti Ventures
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link);
            return (
              <button
                key={link.label}
                onClick={() => handleClick(link)}
                className={`relative text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
                  active ? "text-foreground" : "text-foreground/50 hover:text-foreground/80"
                }`}
                style={active ? { textShadow: "0 0 6px rgba(255,255,255,0.6)" } : undefined}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl mt-2 mx-4 rounded-xl overflow-hidden border border-border/20"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => {
                const active = isActive(link);
                return (
                  <button
                    key={link.label}
                    onClick={() => handleClick(link)}
                    className={`text-sm font-medium py-2.5 px-4 rounded-lg transition-colors text-left ${
                      active ? "text-foreground" : "text-foreground/50 hover:text-foreground"
                    }`}
                    style={active ? { textShadow: "0 0 6px rgba(255,255,255,0.6)" } : undefined}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
