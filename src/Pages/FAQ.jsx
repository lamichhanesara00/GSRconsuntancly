import React from "react";
import { motion } from "framer-motion";

export default function FAQ() {
  const faqItems = [
    {
      question: "1. What is the duration of the Basic Japanese course?",
      answer:
        "The Basic Japanese course typically runs for 8 weeks, with lessons covering fundamental grammar, vocabulary, and pronunciation.",
    },
    {
      question: "2. Do you provide online courses?",
      answer:
        "Yes! We offer online Japanese courses for all levels, including live interactive classes and self-paced materials.",
    },
    {
      question: "3. Are there any free resources available?",
      answer:
        "Absolutely! We provide free resources such as practice exercises, study guides, and access to online communities to support your learning journey.",
    },
    {
      question: "4. How do I enroll in a course?",
      answer:
        'You can enroll by visiting the course page of your desired level and clicking "Enroll Now". Follow the instructions to complete your registration.',
    },
    {
      question: "5. What is the difference between N4 and N2 levels?",
      answer:
        "N4 focuses on basic grammar and vocabulary for everyday conversation, while N2 covers more complex structures, advanced reading, and comprehension skills for professional use.",
    },
    {
      question: "6. Are certificates provided after completing a course?",
      answer:
        "Yes, students who successfully complete a course will receive a certificate indicating their level of proficiency.",
    },
    {
      question: "7. Do I need prior knowledge of Japanese?",
      answer:
        "No prior knowledge is required for Basic Japanese. For advanced courses, prior experience or completion of lower-level courses is recommended.",
    },
    {
      question: "8. How can I practice speaking Japanese outside class?",
      answer:
        "We provide online language exchange partners, conversation clubs, and guided practice exercises to help students improve their speaking skills.",
    },
  ];

  // Container animation
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  // Each FAQ item animation (slide from left or right alternately)
  const getItemVariants = (index) => ({
    hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Mini Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 md:px-20 lg:px-40 py-24 bg-[#002452] rounded-b-3xl shadow-md">
        <motion.h1
          className="text-3xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          FAQ - Japanese Courses
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-200 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Find answers to the most frequently asked questions about our Japanese language courses, from{" "}
          <span className="font-semibold text-yellow-400">Basic Japanese</span> to{" "}
          <span className="font-semibold text-yellow-400">Advanced levels</span>. Learn more about enrollment, course structure, and resources available for your learning journey.
        </motion.p>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-20 lg:px-40 py-16">
        <h2 className="text-3xl font-bold text-[#002452] mb-6">Frequently Asked Questions</h2>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-yellow-400"
              variants={getItemVariants(index)}
            >
              <h3 className="font-semibold text-xl text-[#002452] mb-2">{item.question}</h3>
              <p className="text-gray-700">{item.answer}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
