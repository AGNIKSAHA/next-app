"use client";
import Link from "next/link";
import { usePathname } from "next/navigation"; 
import "./style.css"

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
    { name: "Forgot Password", path: "/forgotPassword" },
];

export default function NavBar() {
    const pathname = usePathname();
    return (
        <nav style={{ padding: "1rem", backgroundColor: "#f0f0f0" }}>
            {navLinks.map((link) => {
                 const isActive = pathname === link.path || (pathname.startsWith(link.path) && link.path !== "/");
                 return(
                <Link className={isActive?"font-bold mr-4":"text-blue-500 mr-4"} key={link.path} href={link.path} style={{ margin: "0 1rem" }}>
                    {link.name}
                </Link>
            )
            })}
        </nav>
    );
}