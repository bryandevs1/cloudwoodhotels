"use client";

import { motion } from "framer-motion";

const BlobBackground = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden -z-10 ${className}`}>
      {/* Top-right floating blob */}
      <motion.svg
        className="absolute -top-20 -right-20 w-[500px] h-[500px] text-wine-700 opacity-[0.07]"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <path
          fill="currentColor"
          d="M44.5,-73.5C58.1,-65.8,70.2,-54.2,77.1,-40.1C84,-26,85.7,-9.4,82.1,5.9C78.5,21.2,69.6,35.2,58.3,46.3C47,57.4,33.3,65.6,18.1,71.7C2.9,77.8,-13.8,81.8,-29.4,78.1C-45,74.4,-59.5,63,-70.2,48.5C-80.9,34,-87.9,16.4,-87.1,-0.9C-86.3,-18.2,-77.9,-35.2,-66.1,-48.5C-54.3,-61.8,-39.1,-71.4,-23.4,-76.9C-7.8,-82.4,8.3,-83.8,24.2,-79.8C40.1,-75.8,55.9,-66.4,44.5,-73.5Z"
          transform="translate(100 100)"
        />
      </motion.svg>

      {/* Bottom-left floating blob */}
      <motion.svg
        className="absolute -bottom-32 -left-32 w-[600px] h-[600px] text-wine-600 opacity-[0.05]"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          y: [0, 15, 0],
          rotate: [0, -8, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <path
          fill="currentColor"
          d="M45.5,-72.5C59.1,-64.1,71.2,-51.2,77.9,-36.1C84.6,-21,85.9,-3.7,81.5,12.3C77.1,28.3,67,43,54.1,53.7C41.2,64.4,25.6,71.1,8.5,75.3C-8.6,79.5,-27.2,81.2,-43.2,75.1C-59.2,69,-72.6,55.1,-79.8,38.5C-87,21.9,-88,2.6,-82.5,-14.9C-77,-32.4,-65,-48.1,-50.5,-57.8C-36,-67.5,-19,-71.2,-1.5,-70.2C16,-69.2,32,-63.5,45.5,-72.5Z"
          transform="translate(100 100)"
        />
      </motion.svg>

      {/* Center-right small accent blob */}
      <motion.svg
        className="absolute top-1/3 right-10 w-[300px] h-[300px] text-gold-300 opacity-[0.08]"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          y: [0, -25, 0],
          x: [0, 10, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <path
          fill="currentColor"
          d="M39.1,-65.5C51.4,-58.2,62.8,-48.5,69.6,-36.1C76.4,-23.7,78.5,-8.6,76.2,5.9C73.9,20.4,67.2,34.3,57.5,45.1C47.8,55.9,35.1,63.6,21,68.5C6.9,73.4,-8.6,75.5,-23.2,72.5C-37.8,69.5,-51.5,61.4,-61.1,49.8C-70.7,38.2,-76.2,23.1,-77.5,7.5C-78.8,-8.1,-75.9,-24.2,-67.6,-36.5C-59.3,-48.8,-45.6,-57.3,-31.8,-63.8C-18,-70.3,-4.1,-74.8,8.6,-73.3C21.3,-71.8,26.8,-64.3,39.1,-65.5Z"
          transform="translate(100 100)"
        />
      </motion.svg>

      {/* Floating diamond shapes */}
      <motion.div
        className="absolute top-1/4 left-[15%] w-4 h-4 bg-wine-700/10 rotate-45"
        animate={{
          y: [0, -30, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-2/3 right-[20%] w-3 h-3 bg-gold-400/15 rotate-45"
        animate={{
          y: [0, -20, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-[8%] w-2 h-2 bg-wine-500/10 rotate-45"
        animate={{
          y: [0, -15, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      {/* Floating circles */}
      <motion.div
        className="absolute top-[15%] right-[30%] w-2 h-2 rounded-full bg-wine-600/10"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[25%] left-[25%] w-3 h-3 rounded-full bg-gold-300/10"
        animate={{
          y: [0, -25, 0],
          x: [0, -8, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
};

export default BlobBackground;
