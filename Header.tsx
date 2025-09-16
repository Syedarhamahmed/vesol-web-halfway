import { useState, useEffect } from "react";

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Aurora Gradient Background */}
      <div className="relative flex items-center justify-between px-6 py-4 overflow-hidden bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-[aurora_8s_ease_infinite] opacity-40 blur-2xl"></div>

        <div className="relative z-10 flex items-center justify-between w-full">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/Vesol logo.png"
              alt="Vesol Marketing Logo"
              className="h-10 w-auto drop-shadow-[0_0_12px_rgba(0,255,255,0.5)]"
            />
          </div>

          {/* Nav Links with Floating Highlight */}
          <nav className="hidden md:flex space-x-8 font-medium">
            {[
              "Home",
              "About",
              "Services",
              "Portfolio",
              "Blog",
              "Careers",
              "FAQ",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative px-2 py-1 text-white transition duration-300 group"
              >
                {item}
                <span className="absolute inset-0 rounded-md bg-gradient-to-r from-cyan-500 to-pink-500 opacity-0 group-hover:opacity-20 transition duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Button */}
          <button className="hidden md:block px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-105 hover:shadow-cyan-400/50 transition">
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
