import Title from './Title';
import assets, { teamData } from '../assets/assets';

import { motion } from 'motion/react';

const Teams = ({ theme }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{staggerChildren:0.2}}
      viewport={{once:true}}
      id="teams"
      className={`flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 transition-colors duration-300 ${
        theme === 'light' ? 'bg-white text-gray-800' : 'bg-[#0f0f0f] text-white'
      }`}
    >
      <Title
        title="Meet the team"
        desc="A passionate team of digital experts dedicated to your brand's success."
        theme={theme}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {teamData.map((team, index) => (
          <motion.div
            initial={{opacity:0, y:30}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.5, delay:index*0.2}}
            viewport={{once:true}}
            key={index}
            className={`flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border shadow-xl transition-all duration-300 hover:scale-105 ${
              theme === 'light'
                ? 'bg-white text-gray-800 border-gray-100 shadow-gray-100'
                : 'bg-gray-900 text-white border-gray-700 shadow-white/5'
            }`}
          >
            <img src={team.image} alt={team.name} className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <h3 className="font-bold text-sm">{team.name}</h3>
              <p className="text-xs opacity-60">{team.title}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Teams;
