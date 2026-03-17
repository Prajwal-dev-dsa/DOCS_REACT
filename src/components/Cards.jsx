import React from "react";
import { motion } from "framer-motion";

function Cards({ data, reference }) {
  const { isOpen, tagColor, tagTitle } = data.tag;
  const color = {
    backgroundColor: tagColor,
  };
  return (
    <motion.div
      drag
      dragConstraints={reference}
      whileDrag={{ scale: 1.1 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 100, bounceDamping: 30 }}
      className="relative flex-shrink-0 w-60 h-72 rounded-[45px] bg-zinc-900 text-white px-8 py-10 overflow-hidden"
    >
      <i className="ri-file-text-line"></i>
      <p className="text-sm leading-tight mt-5 font-semibold">{data.desc}</p>
      <div className="footer absolute bottom-0 w-full left-0">
        <div className="flex items-center justify-between py px-8 mb-5">
          <h5>{data.fileSize}</h5>
          <span className="w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center">
            {data.close ? (
              <i className="ri-close-large-fill"></i>
            ) : (
              <i className="ri-download-2-line"></i>
            )}
          </span>
        </div>
        {isOpen && (
          <div
            style={color}
            className={`tag w-full py-4 flex items-center justify-center`}
          >
            <h3 className="text-sm font-semibold">{tagTitle}</h3>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Cards;
