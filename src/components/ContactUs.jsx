import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { useState } from "react";
import { motion } from "motion/react";
const ContactUs = ({ theme }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY; 
    formData.append("access_key", accessKey);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission!");
        event.target.reset();
      } else {
        toast.error(data.message || "Failed to send message.");
        setResult(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(
        error.message || "An error occurred while sending the message."
      );
      setResult("An error occurred while sending the message");
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="contact-us"
      className={`flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 transition-colors duration-300 ${
        theme === "light" ? "bg-white text-gray-700" : "bg-[#0f0f0f] text-white"
      }`}
    >
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
        theme={theme}
      />

      <motion.form
      initial={{opacity:0, y:30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once:true}}

        onSubmit={onSubmit}
      
        className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        {/* Name Field */}
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div
            className={`flex pl-3 rounded-lg border ${
              theme === "light" ? "border-gray-300" : "border-gray-600"
            }`}
          >
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <p className="mb-2 text-sm font-medium">Email ID</p>
          <div
            className={`flex pl-3 rounded-lg border ${
              theme === "light" ? "border-gray-300" : "border-gray-600"
            }`}
          >
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        {/* Message Field */}
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
            rows={8}
            name="message"
            placeholder="Enter your message"
            className={`w-full p-3 text-sm outline-none rounded-lg border ${
              theme === "light" ? "border-gray-300" : "border-gray-600"
            } bg-transparent`}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-max flex items-center gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-transform duration-300"
        >
          Submit <img src={assets.arrow_icon} className="w-4" alt="" />
        </button>
      </motion.form>
    </motion.div>
  );
};

export default ContactUs;
