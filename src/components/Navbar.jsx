import { RiMenu3Fill } from "@remixicon/react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <header className="w-full h-14 lg:h-16 px-4 lg:px-48 sticky z-50 top-0 flex justify-between items-center bg-cyan-50 border-b border-cyan-100 shadow-xs">

                {/* Logo */}
                <h1 className="text-xl lg:text-2xl font-bold text-cyan-950">
                    Technoverse'26
                </h1>

                {/* Desktop Nav */}
                <div className="hidden lg:flex gap-8 text-xs font-medium text-cyan-900">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/problem-statement">Problem Statement</Link>
                </div>

                {/* Desktop Button */}
                <button className="hidden lg:block text-xs text-white tracking-wider font-medium border border-cyan-300 rounded-full bg-cyan-800 px-5 py-2 cursor-pointer hover:bg-cyan-700 transition">
                    Register Now
                </button>

                {/* Mobile Menu Icon */}
                <RiMenu3Fill className="lg:hidden text-cyan-900 text-xl cursor-pointer" />

            </header>


        </>
    )
}