import { company_logos } from '../assets/assets';
import { motion } from 'motion/react';
const TrustedBy = ({ theme }) => {
  return (
    <motion.div
      initial={{opacity:0, y:30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once:true}}
      className={`flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-10 transition-colors  pt-20 duration-300 ${
        theme === 'light' ? 'bg-white text-gray-700' : 'bg-[#0f0f0f] text-white'
      }`}
    >
      <motion.h3
        initial="hidden"
        whileInView="visible"
        transition={{staggerChildren:0.1}}
        viewport={{once:true}}
        className="font-semibold">Trusted by Leading Companies</motion.h3>
      <motion.div
        initial={{opacity:0, y:30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.5}}
        viewport={{once:true}}
        className="flex items-center justify-center flex-wrap gap-10 m-4">
        {company_logos.map((logo, index) => (
          <motion.img
            variants={{
              hidden: {opacity:0, y:10},
              visible: {opacity:1, y:0}
            }}
            transition={{duration:0.4}}
            key={index}
            src={logo}
            alt=""
            className={`max-h-5 sm:max-h-6 ${
              theme === 'dark' ? 'drop-shadow-xl' : ''
            }`}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default TrustedBy;
