import React, { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks } from "../constants";
import { useNavigate, useLocation } from "react-router-dom";

const MainNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Get current path (default to "home")
  const currentPath = location.pathname.replace("/", "") || "home";

  const handleNavClick = (nav) => {
    navigate(`/${nav.id === "home" ? "" : nav.id.toLowerCase()}`);
    setIsOpen(false);
  };

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((nav) => {
      const isActive = currentPath === nav.id.toLowerCase();
      return (
        <button
          key={nav.id}
          onClick={() => handleNavClick(nav)}
          aria-current={isActive ? "page" : undefined}
          className={`transition-colors font-medium text-left hover:text-greenish-text
            ${isActive ? "text-greenish-text font-semibold" : "text-black"}`}
        >
          {nav.title}
        </button>
      );
    });

  return (
    <>
      {/* Navbar */}
      <nav
        className="fixed w-full z-40 top-[32px] md:top-[48px] bg-whitish-bg shadow-sm"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center px-4 py-5 max-w-7xl mx-auto">
          {/* Left: Logo */}
          <button
            onClick={() => handleNavClick({ id: "home", title: "Home" })}
            className="text-blueish-text font-bold text-xl"
          >
            Top News
          </button>

          {/* Right: Nav Links + CTA */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">{renderNavLinks()}</div>
            <button
              onClick={() => handleNavClick({ id: "blog", title: "Blog" })}
              className="bg-blueishbutton-bg px-4 py-2 rounded text-sm text-black hover:bg-greenishbutton-bg transition-colors"
            >
              Watch Latest
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? (
                <HiX className="text-2xl text-black" />
              ) : (
                <HiMenuAlt3 className="text-2xl text-black" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden px-4 pb-4 flex flex-col items-start gap-4 bg-whitish-bg border-t">
            {renderNavLinks(true)}
            <button
              onClick={() => handleNavClick({ id: "blog", title: "Blog" })}
              className="bg-blueishbutton-bg px-4 py-2 rounded text-sm text-black hover:bg-greenishbutton-bg transition-colors w-full"
            >
              Watch Latest
            </button>
          </div>
        )}
      </nav>
    </>
  );
};

export default MainNavbar;
