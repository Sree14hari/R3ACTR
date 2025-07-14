"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transform-gpu overflow-hidden blur-3xl"
    >
      <motion.div
        style={{
          clipPath:
            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
        }}
        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#8085ff] to-[#4c51bf] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        animate={{
          rotate: [30, 60, 30],
          x: ["-50%", "-40%", "-50%"],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />
      <motion.div
        style={{
          clipPath:
            'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
        }}
        className="relative left-[calc(50%+10rem)] top-[10rem] aspect-[1155/678] w-[40rem] -translate-x-1/2 rotate-[15deg] bg-gradient-to-tr from-[#4c51bf] to-[#2a2d67] opacity-20 sm:left-[calc(50%+15rem)] sm:w-[80rem]"
        animate={{
          rotate: [15, -15, 15],
          x: ["-50%", "-60%", "-50%"],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 12,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 2.5,
        }}
      />
      <motion.div
        style={{
          clipPath:
            'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
        }}
        className="relative left-[calc(50%-20rem)] top-[-15rem] aspect-[1155/678] w-[50rem] -translate-x-1/2 rotate-[-10deg] bg-gradient-to-tr from-[#8085ff] to-[#2a2d67] opacity-25 sm:left-[calc(50%-25rem)] sm:w-[90rem]"
        animate={{
          rotate: [-10, 10, -10],
          x: ["-50%", "-55%", "-50%"],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 1,
        }}
      />
      <motion.div
        style={{
          clipPath:
            'polygon(100% 0, 100% 100%, 0 100%, 0 80%, 50% 50%, 0 20%)',
        }}
        className="relative left-[calc(50%+20rem)] top-[-5rem] aspect-[1155/678] w-[45rem] -translate-x-1/2 rotate-[-45deg] bg-gradient-to-tr from-[#8085ff] to-[#4338ca] opacity-15 sm:left-[calc(50%+30rem)] sm:w-[80rem]"
        animate={{
          rotate: [-45, -25, -45],
          x: ["-50%", "-50%", "-50%"],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 17,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 3.5,
        }}
      />
      <motion.div
        style={{
          clipPath:
            'polygon(50% 100%, 100% 50%, 50% 0, 0 50%)',
        }}
        className="relative left-[calc(50%-15rem)] top-[15rem] aspect-[1155/678] w-[30rem] -translate-x-1/2 rotate-[5deg] bg-gradient-to-tr from-[#6d28d9] to-[#2a2d67] opacity-20 sm:left-[calc(50%-20rem)] sm:w-[60rem]"
        animate={{
          rotate: [5, 25, 5],
          x: ["-50%", "-45%", "-50%"],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 14,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 0.5,
        }}
      />
      <motion.div
        style={{
          clipPath:
            'polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        }}
        className="relative left-[calc(50%+5rem)] top-[5rem] aspect-[1155/678] w-[25rem] -translate-x-1/2 rotate-[5deg] bg-gradient-to-tr from-[#8085ff] to-[#4338ca] opacity-25 sm:left-[calc(50%+10rem)] sm:w-[50rem]"
        animate={{
          y: [0, -60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 1.5,
        }}
      />
      <motion.div
        style={{
          clipPath: 'circle(20% at 80% 80%)',
        }}
        className="relative left-[calc(50%-25rem)] top-[20rem] aspect-[1155/678] w-[35rem] -translate-x-1/2 rotate-[-20deg] bg-gradient-to-tr from-[#4c51bf] to-[#6d28d9] opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 16,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 2,
        }}
      />
      <motion.div
        style={{
          clipPath: 'ellipse(40% 60% at 50% 50%)',
        }}
        className="relative left-[calc(50%+25rem)] top-[-20rem] aspect-[1155/678] w-[40rem] -translate-x-1/2 rotate-[25deg] bg-gradient-to-tr from-[#8085ff] to-[#2a2d67] opacity-15"
        animate={{
          rotate: [25, 5, 25],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 19,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 3,
        }}
      />
    </div>
  );
}
