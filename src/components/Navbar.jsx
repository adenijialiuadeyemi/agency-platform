import { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion } from "motion/react";

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <motion.div
      initial={{opacity:0, y:-50}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6, ease:'easeOut'}}
      className={`flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 font-medium transition-colors
       ${theme === 'light' ? 'bg-slate-50 text-gray-700' : 'bg-gray-900 text-white'}
      `}
    >
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        className="w-32 sm:w-40"
        alt="logo"
      />

      {/* Desktop Nav */}
      <div className={`hidden sm:flex items-center gap-5 text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
        <a href="#" className="hover:border-b">Home</a>
        <a href="#services" className="hover:border-b">Services</a>
        <a href="#our-work" className="hover:border-b">Our Work</a>
        <a href="#contact-us" className="hover:border-b">Contact Us</a>
      </div>

      {/* Connect Button + Theme Toggle */}
      <div className="flex items-center gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
        <a
          href="#contact-us"
          className="hidden sm:flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full text-sm hover:scale-103 transition-all"
        >
          Connect <img src={assets.arrow_icon} width={14} alt="arrow" />
        </a>
      </div>

      {/* Mobile Menu Icon */}
      <img
        src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
        alt="menu"
        onClick={() => setSidebarOpen(true)}
        className="w-8 sm:hidden"
      />

      {/* Mobile Sidebar */}
      <div
        className={`sm:hidden fixed top-0 bottom-0 right-0 min-h-screen w-60 pt-20 px-10 flex flex-col gap-5 transition-all
          bg-primary text-white ${theme === "dark" ? "bg-black text-white" : ""}
          ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <img
          src={assets.close_icon}
          alt="close"
          className="w-5 absolute right-4 top-4"
          onClick={() => setSidebarOpen(false)}
        />
        <a onClick={() => setSidebarOpen(false)} href="#">Home</a>
        <a onClick={() => setSidebarOpen(false)} href="#services">Services</a>
        <a onClick={() => setSidebarOpen(false)} href="#our-work">Our Work</a>
        <a onClick={() => setSidebarOpen(false)} href="#contact-us">Contact Us</a>
      </div>
    </motion.div>
  );
};

export default Navbar;
