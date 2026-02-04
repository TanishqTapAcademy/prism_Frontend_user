import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar,
  NavbarLogo,
  NavbarProfile,
} from "@/components/ui/resizable-navbar";

const navItems = [
  { name: "Home", link: "/" },
  { name: "Courses", link: "/courses" },
  { name: "SkillDojo", link: "/contact" },
];

export default function StepLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // TODO: wire to auth/user state when available
  const userName = "Saify";

  return (
    <>
      <div className="relative w-full">
        <Navbar>
          {/* Desktop Navigation */}
          <NavBody>
            <NavbarLogo />
            <NavItems items={navItems} onItemClick={() => setIsMobileMenuOpen(false)} />
            <NavbarProfile userName={userName} />
          </NavBody>

          {/* Mobile Navigation */}
          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>

            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <Link
                  key={`mobile-link-${idx}`}
                  to={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative text-white/80 hover:text-white"
                >
                  <span className="block">{item.name}</span>
                </Link>
              ))}
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </div>

      <Outlet />
    </>
  );
}

