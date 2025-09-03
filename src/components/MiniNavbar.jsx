import { FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";
import { socialLinks } from "../constants";
import { marqueeVariant } from "../utils/motion";

const MiniNavbar = () => {
  return (
    <>
      {/* Desktop Version */}
      <div
        className="hidden md:flex fixed top-0 left-0 w-full 
                   bg-blueish-bg text-whitish-header-text text-sm 
                   py-2 px-6 justify-between items-center z-50"
      >
        {/* Left: Email & Phone */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-greenish-text" />
            <span>info@example.com</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone className="text-greenish-text" />
            <span>+254 700 000 000</span>
          </div>
        </div>

        {/* Center: Slogan */}
        <div className="overflow-hidden whitespace-nowrap w-full max-w-sm">
          <motion.div
            variants={marqueeVariant}
            animate="animate"
            className="text-greenish-text font-semibold"
          >
            Building Digital Solutions That Drive Growth 🚀
          </motion.div>
        </div>

        {/* Right: Social Links */}
        <div className="flex gap-3">
          {socialLinks.map(({ id, url, name, Icon }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="p-2 rounded-full bg-blueishbutton-bg text-whiteish-header-text 
                         hover:bg-greenishbutton-bg transition-colors"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Version */}
      <div
        className="flex md:hidden fixed top-0 left-0 w-full 
                   bg-blueish-bg text-whitish-header-text text-xs 
                   py-1.5 px-3 justify-between items-center z-50"
      >
        {/* Left: Contact Info */}
        <div className="flex items-center gap-3">
          <a href="mailto:info@example.com" className="flex items-center gap-1">
            <FaEnvelope className="text-greenish-text" />
            <span>info@example.com</span>
          </a>
      
        </div>

        {/* Right: Social Links */}
        <div className="flex gap-2">
          {socialLinks.map(({ id, url, name, Icon }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="p-1.5 rounded-full bg-blueishbutton-bg text-whiteish-header-text 
                         hover:bg-greenishbutton-bg transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default MiniNavbar;
