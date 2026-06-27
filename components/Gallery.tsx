"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Icon from "./Icon";

export default function Gallery({ images, columns = 3 }: { images: string[]; columns?: number }) {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const prev = () => setActive((a) => (a === null ? a : (a - 1 + images.length) % images.length));
  const next = () => setActive((a) => (a === null ? a : (a + 1) % images.length));

  return (
    <>
      <div className={`columns-2 gap-4 sm:gap-5 ${columns === 3 ? "lg:columns-3" : "lg:columns-4"}`}>
        {images.map((src, i) => (
          <motion.button
            key={src}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            className="group mb-4 block w-full overflow-hidden rounded-2xl bg-royal-100 sm:mb-5"
          >
            <Image
              src={src}
              alt={`Brain Champions moment ${i + 1}`}
              width={600}
              height={400}
              sizes="(max-width: 640px) 50vw, 33vw"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-royal-950/95 p-4 backdrop-blur"
          >
            <button onClick={close} className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
              <Icon name="close" size={22} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6" aria-label="Previous">
              <Icon name="arrow" size={22} className="rotate-180" />
            </button>
            <motion.div
              key={active}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[82vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            >
              <Image src={images[active]} alt="" width={1400} height={1000} className="h-auto max-h-[82vh] w-full object-contain" />
            </motion.div>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6" aria-label="Next">
              <Icon name="arrow" size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
