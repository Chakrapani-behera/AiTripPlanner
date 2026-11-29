"use client";

import { useEffect, useRef } from "react";
import NavLinks from "./NavLinks";
import { MenuInsiderProps } from "@/lib/types/ui.types";
import { X } from "lucide-react";

interface ComponentProps extends Partial<MenuInsiderProps> {
   onClick?: boolean; // Backward compatibility for legacy prop naming
}

const MenuInsider = ({ isOpen, onClick, onClose }: ComponentProps) => {
   const isVisible = isOpen ?? onClick ?? false;
   const menuRef = useRef<HTMLDivElement>(null);

   // Handle keypress (Escape key to close menu)
   useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
         if (e.key === "Escape" && isVisible && onClose) {
            onClose();
         }
      };

      if (isVisible) {
         document.addEventListener("keydown", handleKeyDown);
         // Prevent scroll when menu is open
         document.body.style.overflow = "hidden";
      }

      return () => {
         document.removeEventListener("keydown", handleKeyDown);
         document.body.style.overflow = "unset";
      };
   }, [isVisible, onClose]);

   if (!isVisible) return null;

   return (
      <div className="fixed inset-0 top-[73px] z-50 md:hidden flex flex-col">
         {/* Backdrop */}
         <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 -z-10"
            onClick={onClose}
            aria-hidden="true"
         />

         {/* Drawer Menu Panel */}
         <div 
            ref={menuRef}
            className="w-full bg-zinc-950/95 border-b border-slate-800 shadow-2xl p-5 backdrop-blur-xl animate-in slide-in-from-top duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
         >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
               <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Navigation
               </span>
               {onClose && (
                  <button
                     onClick={onClose}
                     className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
                     aria-label="Close navigation menu"
                  >
                     <X className="w-5 h-5" />
                  </button>
               )}
            </div>

            {/* NavLinks List */}
            <nav>
               <NavLinks className="flex-col gap-2.5 w-full" onItemClick={onClose} />
            </nav>
         </div>
      </div>
   );
};

export default MenuInsider;
