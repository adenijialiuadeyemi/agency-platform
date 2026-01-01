import assets from '../assets/assets';
import Title from './Title';
import ServiceCard from './ServiceCard';
import { motion } from 'motion/react';
const Services = ({ theme }) => {
  const servicesData = [
    {
      title: 'Advertising',
      description:
        'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon: assets.ads_icon,
    },
    {
      title: 'Content marketing',
      description: 'We help you execute your plan and deliver results.',
      icon: assets.marketing_icon,
    },
    {
      title: 'Content writing',
      description:
        'We help you create a marketing strategy that drives results.',
      icon: assets.content_icon,
    },
    {
      title: 'Social media',
      description:
        'We help you build a strong social media presence and engage with your audience.',
      icon: assets.social_icon,
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{staggerChildren:0.2}}
      viewport={{once:true}}
      id="services"
      className={`relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 transition-colors duration-300 ${
        theme === 'light' ? 'bg-white text-gray-700' : 'bg-[#0f0f0f] text-white'
      }`}
    >
      {theme === 'light' && (
        <img
          src={assets.bgImage2}
          alt=""
          className="absolute -top-[110px] -left-[70px] -z-10"
        />
      )}

      <Title
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
        theme={theme}
      />

      <div className="flex flex-col md:grid grid-cols-2 gap-6">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            service={service}
            index={index}
            theme={theme}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
