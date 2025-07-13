"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import Image from "next/image";

const imageVariants = {
  initial: { scale: 1, opacity: 0.8 },
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.8, 1, 0.8],
    transition: {
      duration: 1.5,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};


export default function Loader({ onComplete }: { onComplete: () => void }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 2500); // Duration of the loader
        return () => clearTimeout(timer);
    }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
       <motion.div
        variants={imageVariants}
        initial="initial"
        animate="animate"
      >
        <Image
          src="/images/rfretr.png"
          alt="R3ACTR Logo"
          width={200}
          height={40}
          priority
        />
      </motion.div>
    </div>
  );
}
