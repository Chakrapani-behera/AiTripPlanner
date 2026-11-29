import Link from "next/link";

const ProfileDropdown = () => {
    const links=[{ name: "Your Profile", href: "/profile" }, { name: "Settings", href: "/settings" }, { name: "Sign out", href: "/sign-out" }]
  return (
    
    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
      {
        links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            {link.name}
          </Link>
        ))
      }
    </div>
  );
}
export default ProfileDropdown