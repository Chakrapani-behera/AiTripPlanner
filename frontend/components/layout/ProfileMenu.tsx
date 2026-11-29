import { useAuth } from "@/context/AuthContext";
import ProfileDropdown from "./ProfileDropdown"
import {  useState } from "react";
import {  User } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { ChevronUp } from 'lucide-react';
import Link from "next/link";
const ProfileMenu=() => {
    const { user,loading } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const toggleProfileMenu = () => {
        setShowProfileMenu(!showProfileMenu);
    };
   return (
    <>
        {
            user ? (
                <div className="relative">
                    <button onClick={toggleProfileMenu} className="flex items-center focus:outline-none">
                        <User className="w-6 h-6 text-gray-600" />{user.username}
                        {showProfileMenu ? (
                            <span className="ml-1">
                                <ChevronUp className="w-4 h-4 text-gray-600" />
                            </span>
                        ) : (
                        <span className="ml-1">
                            <ChevronDown className="w-4 h-4 text-gray-600" />
                        </span>
                        )}
                    </button>
                    {showProfileMenu && <ProfileDropdown />}
                </div>

            ):(<Link href="/signin" className="px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors duration-200">
                Sign In
            </Link>)
        }
      
    </>
   );
}
export default ProfileMenu;