import assets from '../assets/assets';
import { motion } from 'motion/react';
const Footer = ({ theme }) => {
  return (
    <motion.div
      initial={{opacity:0, y:30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once:true}}
      className={`pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 transition-colors duration-300 ${
        theme === 'light' ? 'bg-slate-50 text-gray-700' : 'bg-gray-900 text-white'
      }`}
    >
      {/* Top section */}
      <motion.div
      initial={{opacity:0, y:-30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once:true}}
      className="flex justify-between max-lg:flex-col gap-10">
        {/* Branding + Navigation */}
        <motion.div
          initial={{opacity:0, y:-30}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.6, delay:0.2}}
          viewport={{once:true}}
          className="flex flex-col gap-6">
          <img
            src={theme === 'dark' ? assets.logo_dark : assets.logo}
            className="w-32 sm:w-44"
            alt="Logo"
          />
          <p className="max-w-md text-sm">
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
          <ul className="flex flex-wrap gap-6 text-sm">
            <li>
              <a className="hover:text-primary transition-colors" href="#hero">Home</a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#services">Services</a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#our-work">Our Work</a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#testimonial">Testimonial</a>
            </li>
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
        initial={{opacity:0, y:-30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6, delay:0.2}}
        viewport={{once:true}}
          className={`transition-colors duration-300 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-400'
          }`}
        >
          <h3 className="font-semibold">Subscribe to our newsletter</h3>
          <p className="text-sm mt-2 mb-6">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <form className="flex gap-2 text-sm">
            <input
              type="email"
              placeholder="Enter your email"
              className={`w-full p-3 text-sm outline-none rounded bg-transparent ${
                theme === 'light'
                  ? 'text-gray-700 border border-gray-300'
                  : 'text-gray-200 border border-gray-500'
              }`}
              required
            />
            <button
              type="submit"
              className="bg-primary text-white rounded px-6 hover:scale-105 transition-transform"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </motion.div>

      {/* Divider */}
      <hr className="border-gray-300 dark:border-gray-600 my-6" />

      {/* Bottom section */}
      <motion.div className="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap">
        <p>Copyright 2025 © agency.ai - All Right Reserved.</p>
        <div className="flex items-center gap-4">
          <img src={assets.facebook_icon} alt="Facebook" />
          <img src={assets.twitter_icon} alt="Twitter" />
          <img src={assets.instagram_icon} alt="Instagram" />
          <img src={assets.linkedin_icon} alt="LinkedIn" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;
