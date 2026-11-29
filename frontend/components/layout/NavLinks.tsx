"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLinkProps } from "@/lib/types/ui.types";
import { LayoutDashboard, PlusCircle, Compass } from "lucide-react";

const NavLinks = ({ className = "", onItemClick }: NavLinkProps) => {
   const pathname = usePathname();

   const links = [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Create Trip", href: "/create-trip", icon: PlusCircle },
      { name: "My Trips", href: "/my-trips", icon: Compass },
   ];

   return (
      <ul className={`flex gap-6 ${className}`}>
         {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
               <li key={link.href} className="w-full md:w-auto">
                  <Link
                     href={link.href}
                     onClick={onItemClick}
                     className={`
                        flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
                        ${
                           isActive
                              ? "text-teal-400 bg-teal-500/10 border border-teal-500/20 shadow-sm"
                              : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                        }
                     `}
                  >
                     <Icon className={`w-4 h-4 ${isActive ? "text-teal-400" : "text-slate-400 group-hover:text-slate-200"}`} />
                     <span>{link.name}</span>
                  </Link>
               </li>
            );
         })}
      </ul>
   );
};

export default NavLinks;