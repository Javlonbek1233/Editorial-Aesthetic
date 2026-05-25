import { motion } from 'motion/react';

interface SkeletonGridProps {
  count?: number;
}

export default function SkeletonGrid({ count = 8 }: SkeletonGridProps) {
  const SkeletonsArray = Array.from({ length: count }, (_, idx) => idx);

  const shimmerVariants = {
    pulse: {
      opacity: [0.4, 0.8, 0.4],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in" id="skeleton-grid">
      {SkeletonsArray.map((i) => (
        <div
          key={i}
          className="flex flex-col bg-zinc-900/60 border border-zinc-800/40 rounded-lg p-0 pb-3"
        >
          {/* Backdrop Image Shimmer */}
          <motion.div
            variants={shimmerVariants}
            animate="pulse"
            className="aspect-video w-full rounded-t-lg bg-zinc-800"
          />

          {/* Lines Shimmers */}
          <div className="px-3 pt-3 space-y-2">
            <motion.div
              variants={shimmerVariants}
              animate="pulse"
              className="h-4 bg-zinc-800 rounded w-3/4"
            />
            <motion.div
              variants={shimmerVariants}
              animate="pulse"
              className="h-2.5 bg-zinc-800 rounded w-1/2"
            />

            <div className="flex items-center justify-between pt-3 border-t border-zinc-800/60 mt-1">
              <motion.div
                variants={shimmerVariants}
                animate="pulse"
                className="h-3 bg-zinc-800 rounded w-1/4"
              />
              <div className="flex gap-1.5">
                <motion.div
                  variants={shimmerVariants}
                  animate="pulse"
                  className="w-6 h-6 rounded-full bg-zinc-800"
                />
                <motion.div
                  variants={shimmerVariants}
                  animate="pulse"
                  className="w-6 h-6 rounded-full bg-zinc-800"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
