"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavLinks from "./NavLinks";
import MenuInsider from "./MenuInsider";
import ProfileMenu from "./ProfileMenu";
import { Menu, X } from "lucide-react";

const Navbar = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const pathname = usePathname();

   // Close mobile menu automatically when navigating to a new page
   useEffect(() => {
      setIsMenuOpen(false);
   }, [pathname]);

   const toggleMenu = () => {
      setIsMenuOpen((prev) => !prev);
   };

   const closeMenu = () => {
      setIsMenuOpen(false);
   };

   return (
      <header className="sticky top-0 z-40 w-full bg-black/95 backdrop-blur-md border-b border-slate-800 shadow-md">
         <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-white">
            <div className="flex items-center justify-between gap-6">
               <Link
                  href="/"
                  className="
                     text-xl
                     font-extrabold
                     tracking-wide
                     text-white hover:text-teal-400
                     transition-colors
                     duration-200"
               >
                  AiTripPlanner
               </Link>

               {/* Desktop Navigation Links */}
               <NavLinks className="hidden md:flex items-center" />

               <div className="flex items-center gap-3">
                  <ProfileMenu />

                  {/* Mobile Hamburger Toggle Button */}
                  <button
                     onClick={toggleMenu}
                     className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                     aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                     aria-expanded={isMenuOpen}
                  >
                     {isMenuOpen ? (
                        <X className="w-6 h-6 text-teal-400" />
                     ) : (
                        <Menu className="w-6 h-6 text-white" />
                     )}
                  </button>
               </div>
            </div>
         </nav>

         {/* Mobile Navigation Menu Drawer */}
         <MenuInsider isOpen={isMenuOpen} onClose={closeMenu} />
      </header>
   );
};

export default Navbar;
