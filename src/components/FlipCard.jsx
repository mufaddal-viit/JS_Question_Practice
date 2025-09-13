import { useState } from "react";
import { motion } from "framer-motion";

function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="flex w-120 h-80 perspective cursor-pointer"
      onClick={() => setFlipped((prev) => !prev)}
    >
      <div
        className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-white  border-orange-400 rounded-xl  flex items-center justify-center p-4">
          {front}
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-white  border-orange-400 rounded-xl  flex items-center justify-center p-4">
          {back}
        </div>
      </div>
    </div>
  );
}
function FlipCard1({ front, back }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="w-120 h-80 perspective cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-transform duration-500"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.1 }}
      >
        {/* FRONT */}
        <div className="absolute w-full h-full bg-orange-500/40 text-white flex items-center justify-center text-2xl font-bold rounded-xl backface-hidden">
          {front}
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full bg-orange-500/40 text-white flex items-center justify-center text-2xl font-bold rounded-xl backface-hidden rotate-y-180">
          {back}
        </div>
      </motion.div>
    </div>
  );
}

export default FlipCard1;
