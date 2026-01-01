import Title from './Title';
import assets from '../assets/assets';
import { motion } from 'motion/react';
const workData = [
  {
    title: 'Mobile app marketing',
    description:
      'We turn bold ideas into powerful digital solutions that connect, engage...',
    image: assets.work_mobile_app,
  },
  {
    title: 'Dashboard management',
    description: 'We help you execute your plan and deliver results.',
    image: assets.work_dashboard_management,
  },
  {
    title: 'Fitness app promotion',
    description:
      'We help you create a marketing strategy that drives results.',
    image: assets.work_fitness_app,
  },
];

const OurWork = ({ theme }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{staggerChildren:0.2}}
      viewport={{once:true}}
      id="our-work"
      className={`flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 transition-colors duration-300 ${
        theme === 'light' ? 'bg-white text-gray-700' : 'bg-[#0f0f0f] text-white'
      }`}
    >
      <Title
        title="Our latest work"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
        theme={theme}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
        {workData.map((work, index) => (
          <motion.div
            initial={{opacity:0, y:30}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.5, delay:index*0.2}}
            viewport={{once:true}}
            key={index}
            className={`rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 ${
              theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-800 text-white'
            }`}
          >
            <img src={work.image} alt={work.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{work.title}</h3>
              <p className="text-sm">{work.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default OurWork;
