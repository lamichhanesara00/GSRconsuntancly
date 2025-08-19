import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";

// CountUp component for animated numbers
const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      // Animate color from white to yellow-orange
      controls.start({
        color: `rgb(${255}, ${200 + Math.floor(55 * progress)}, ${50 + Math.floor(50 * progress)})`,
      });

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, controls]);

  return (
    <motion.span animate={controls} style={{ display: "inline-block" }}>
      {count}
      {suffix}
    </motion.span>
  );
};

// Hero Section focused on Japanese courses
const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const statsVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.5 } },
  };

  return (
    <div className="h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#002452] to-[#f97316]">
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center text-white"
        >
          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4"
          >
            GSR Educational Academy
          </motion.h1>

          {/* Focus on Japanese Courses */}
          <motion.p
            variants={itemVariants}
            className="text-lg lg:text-xl text-yellow-100 mb-4 max-w-3xl"
          >
            Specializing in <span className="font-bold text-yellow-300">Japanese Language Courses</span> 
            from <span className="font-bold text-yellow-300">Basic (N5)</span> to 
            <span className="font-bold text-yellow-300"> Super Advanced (N1)</span> levels. 
            Join our interactive classes and conversation programs to confidently speak Japanese 
            and explore Japanese culture.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4 my-8"
          >
            <Link to="/courses">
              <motion.button
                variants={buttonVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#002452] font-semibold px-8 py-4 rounded-full text-lg transition-colors duration-200 hover:bg-yellow-50"
              >
                View Courses
              </motion.button>
            </Link>

            <Link to="/admission-form">
              <motion.button
                variants={buttonVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-100 text-[#002452] font-semibold px-8 py-4 rounded-full text-lg transition-colors duration-200 hover:bg-white"
              >
                Enroll Now
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={statsVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-8 justify-center max-w-3xl mx-auto"
          >
            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={120} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Tutors
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={5400} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Students
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={15} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Courses
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
