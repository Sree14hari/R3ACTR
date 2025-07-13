"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ParticleImage } from "./ParticleImage";
import { motion } from "framer-motion";

export default function Loader({ onComplete }: { onComplete: () => void }) {
    const [startAnimation, setStartAnimation] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setStartAnimation(true);
        }, 2000); 
        const completionTimer = setTimeout(() => {
            onComplete();
        }, 4000); 

        return () => {
            clearTimeout(timer);
            clearTimeout(completionTimer);
        }
    }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-background"
      initial={{ opacity: 1 }}
      animate={{ opacity: startAnimation ? 0 : 1 }}
      transition={{ duration: 1, delay: 1 }}
    >
        <Canvas camera={{ position: [0, 0, 250], fov: 50 }}>
            <Suspense fallback={null}>
                <ParticleImage startAnimation={startAnimation} />
            </Suspense>
        </Canvas>
    </motion.div>
  );
}
