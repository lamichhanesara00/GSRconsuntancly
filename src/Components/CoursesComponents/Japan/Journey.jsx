import React from "react";

export default function JourneySection() {
  const steps = [
    {
      id: 1,
      title: "Select Your Program & University",
      description: "Choose a program and university that matches your goals.",
    },
    {
      id: 2,
      title: "Prepare & Submit Application",
      description: "Prepare your application and submit required documents.",
    },
    {
      id: 3,
      title: "Apply for Student Visa",
      description:
        "Apply for a student visa and get ready for an unforgettable experience.",
    },
  ];

  return (
    <section className="relative py-20 px-6 m-6 md:m-12 rounded-2xl overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517154421773-0529f29ea451?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Seoul cityscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#002452]/60 rounded-2xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Your Journey to Japan
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90">
            Embark on an exciting journey to study in Japan! From choosing the
            right course to settling in your new city, we support every step of
            your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="bg-[#002452] py-5 px-2 rounded-xl shadow-lg border border-white/10 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-[#002452] font-bold text-lg">
                  {step.id}
                </div>
                <h3 className="font-semibold text-xl text-white">
                  {step.title}
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA Button */}
        <div className="mt-12">
          <button className="bg-yellow-400 text-[#002452] font-extrabold px-8 py-2 rounded-lg hover:bg-yellow-500 transition-colors shadow-lg hover:scale-105 transform">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );
}
