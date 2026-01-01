import {motion} from 'motion/react';
const ServiceCard = ({ service, index, theme }) => {
  return (
    <motion.div
      initial ={{opacity:0, y:30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, delay:index*0.2}}
      viewport={{once:true}}
      className={`relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border shadow-2xl transform transition-transform duration-300
        ${theme === 'light'
          ? 'bg-white text-gray-700 border-gray-200 shadow-gray-100'
          : 'bg-gray-900 text-white/80 border-gray-700 shadow-white/10'}
        hover:scale-105
      `}
    >
      {/* Card content */}
      <div className="flex items-center gap-10 p-8">
        {/* Icon */}
        <div className={`rounded-full ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'}`}>
          <img
            src={service.icon}
            alt={service.title}
            className={`max-w-24 rounded-full m-2 ${theme === 'light' ? 'bg-white' : 'bg-gray-900'}`}
          />
        </div>

        {/* Text */}
        <div className="flex-1">
          <h3 className="font-bold">{service.title}</h3>
          <p className="text-sm mt-2">{service.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
