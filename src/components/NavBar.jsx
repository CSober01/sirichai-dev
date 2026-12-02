import { useState } from "react";
import logo from "../assets/logo.svg";
import menuIcon from "../assets/menu.svg";

export function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative w-full border-b border-[#DAD6D1] bg-[#F9F8F6]">
      <nav className="flex h-12 items-center justify-between px-6 xl:h-20 xl:px-[120px]">
        {/* Logo */}
        <a href="/" aria-label="Home">
          <img src={logo} alt="Logo" className="size-6 xl:size-11" />
        </a>

        {/* ปุ่ม Hamburger บน Mobile */}
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="cursor-pointer xl:hidden"
        >
          <img src={menuIcon} alt="" className="size-6" />
        </button>

        {/* ปุ่ม Log in / Sign up บน Desktop */}
        <div className="hidden items-center gap-2 xl:flex">
          <a
            href="/login"
            className="flex h-12 items-center rounded-full border border-[#75716B] bg-white px-10 text-base font-medium text-[#26231E] transition-colors hover:bg-[#EFEEEB]"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="flex h-12 items-center rounded-full bg-[#26231E] px-10 text-base font-medium text-white transition-opacity hover:opacity-85"
          >
            Sign up
          </a>
        </div>
      </nav>

      {/* Dropdown Menu เมื่อกดปุ่ม Hamburger บน Mobile */}
      {isMenuOpen && (
        <div className="flex flex-col gap-4 border-t border-[#DAD6D1] bg-[#F9F8F6] px-6 py-8 xl:hidden">
          <a
            href="/login"
            className="flex h-12 w-full items-center justify-center rounded-full border border-[#75716B] bg-white text-base font-medium text-[#26231E]"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="flex h-12 w-full items-center justify-center rounded-full bg-[#26231E] text-base font-medium text-white"
          >
            Sign up
          </a>
        </div>
      )}
    </header>
  );
}