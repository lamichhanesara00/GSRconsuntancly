import React, { useRef, useState } from "react";
import { CheckCircle } from "lucide-react";
import JapanStudySection from "../Components/CoursesComponents/Japan/JapanStudySection";
import JourneySection from "../Components/CoursesComponents/Japan/Journey";

const RequirementCard = ({ title, items, bgColor }) => (
  <div className={`rounded-lg p-6 shadow-md ${bgColor}`}>
    <h3 className="text-xl font-semibold mb-4 text-[#1A1A1A]">{title}</h3>
    <ul className="space-y-3 text-sm text-gray-800">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <CheckCircle className="text-green-600 w-4 h-4 mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default function StudyJapan() {
  const form = useRef();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(form.current);
    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const phone = formData.get("user_phone");
    const preferredStudy = formData.get("preferred_study");
    const message = formData.get("message");

    const whatsappMessage = `Hello Omni Global,%0A%0AI am interested in studying in Japan. Here are my details:%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0APreferred Study: ${preferredStudy}%0AMessage: ${message}%0A%0APlease get in touch with me.`;

    const whatsappURL = `https://wa.me/9779860444420?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");
    form.current.reset();
  };

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="min-h-screen bg-cover bg-center relative"
        style={{ backgroundImage: "url('/studyinjapan.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-20">
          <div className="text-white space-y-6">
            <h4 className="text-lg font-medium bg-white/20 inline-block px-3 py-1 rounded-full">
              Study in Japan
            </h4>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white drop-shadow-lg">
              Discover Quality Education & Culture
            </h1>
            <p className="text-lg md:text-xl max-w-lg text-gray-100">
              Explore world-class universities, innovation, and rich cultural
              experiences with Omni Global’s expert support.
            </p>
            <a
              href="#form"
              className="inline-block bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold py-3 px-6 rounded-full transition duration-300"
            >
              Get Free Consultation
            </a>
          </div>

          {/* FORM */}
          <div id="form" className="bg-white/95 mt-20 rounded-lg p-6 shadow-xl">
            <h3 className="text-xl font-bold text-[#005B99] mb-4">
              Start Your Japan Journey
            </h3>
            <form ref={form} onSubmit={sendWhatsApp} className="space-y-4">
              <input
                type="text"
                name="user_name"
                placeholder="Your Full Name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <input
                type="email"
                name="user_email"
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <input
                type="tel"
                name="user_phone"
                placeholder="Phone Number"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <select
                name="preferred_study"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Select Preferred Study</option>
                <option>Undergraduate</option>
                <option>Postgraduate</option>
                <option>PhD</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about your study plans"
                rows="3"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold py-3 rounded-lg"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* YOUR JOURNEY TO JAPAN SECTION */}
      <JourneySection />

      {/* JAPAN POSTER IMAGE */}
      <JapanStudySection />

      {/* REQUIREMENTS */}
      <section className="py-20 px-4 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#002244] mb-4">
            Japan Study Requirements
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Ensure you meet academic, financial, and visa requirements before
            applying.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RequirementCard
              title="Academic Requirements"
              bgColor="bg-blue-50"
              items={[
                "Completed +2 with strong GPA",
                "Bachelor's degree for master's programs",
                "Academic transcripts and certificates",
              ]}
            />
            <RequirementCard
              title="Language/Test Requirements"
              bgColor="bg-green-50"
              items={[
                "JLPT N2/N1 for Japanese programs",
                "IELTS 6.0+ or TOEFL for English programs",
                "University-specific entrance tests",
              ]}
            />
            <RequirementCard
              title="Financial Requirements"
              bgColor="bg-yellow-50"
              items={[
                "Proof of financial capacity for tuition + living",
                "Minimum $10,000 in savings or sponsorship",
                "Scholarship documents (if any)",
              ]}
            />
            <RequirementCard
              title="Visa Requirements"
              bgColor="bg-red-50"
              items={[
                "Certificate of Eligibility (COE)",
                "Letter of Acceptance",
                "Student Visa Application and Fees",
                "Proof of financial support",
              ]}
            />
          </div>
        </div>
      </section>
      {/* STUDY ABROAD SECTION */}
      <section className="py-20 px-9 m-4 bg-white rounded-2xl">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
          {/* IMAGE */}
          <div className="flex items-stretch h-full">
            <img
              src="/Studyinjapan.jpeg"
              alt="Study Abroad in Japan"
              className="w-full h-full md:h-[500px] rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* TEXT */}
          <div className="space-y-4 flex flex-col justify-center h-full">
            <h3 className="text-2xl font-bold mb-2 text-[#002244]">
              Study Abroad in Japan
            </h3>
            <h3 className="text-2xl font-bold mb-2 text-[#002244]">
              日本語版 / Japanese
            </h3>

            <p className="text-gray-700">
              日本での留学は、世界クラスの教育、豊かな文化、そしてアジアで最も進んだ国の一つである日本の最新技術を体験する機会を学生に提供します。学生は、自分の学問やキャリアの目標に応じて、日本の大学、専門学校、または語学プログラムに入学することができます。
            </p>

            <p className="text-gray-700">
              学生は、日本語または英語で授業に参加し、クラブ活動や地域コミュニティへの関わりを通じて、文化に完全に没入する体験ができます。日常生活では、公共交通機関の利用、買い物、食事、日本の祭りへの参加などを通して、独立性と異文化理解力を高めることができます。
            </p>

            <p className="text-gray-700">
              Studying abroad in Japan provides students with the opportunity to
              experience world-class education, rich culture, and modern
              technology in one of the most advanced countries in Asia. Students
              can enroll in Japanese universities, vocational schools, or
              language programs depending on their academic and career goals.
            </p>

            <p className="text-gray-700">
              Students experience full cultural immersion by attending classes
              in Japanese or English, participating in club activities, and
              engaging with local communities. Daily life includes navigating
              public transportation, shopping, dining, and experiencing Japanese
              festivals, which enhances both independence and cross-cultural
              understanding.
            </p>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION SECTION */}
      <section className="py-20 px-9 m-4 bg-white rounded-2xl">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
          {/* TEXT */}
          <div className="space-y-4 flex flex-col justify-center h-full">
            <h3 className="text-2xl font-bold mb-2 text-[#002244]">
              Accommodation in Japan
            </h3>

            <p className="text-gray-700">
              日本での留学生活では、ホストファミリーや学生寮、シェアハウスなど、様々な宿泊形態があります。ホストファミリーとの生活では、日常的な日本文化やマナーを学べるだけでなく、家族との交流を通して言語能力も自然に向上します。学生寮では、他の留学生や日本人学生との共同生活を通じて友人関係を築くことができ、生活習慣やルールを学ぶ良い機会となります。
            </p>

            <p className="text-gray-700">
              また、シェアハウスやアパートを選ぶ場合は、プライベートな空間が確保できるため、勉強に集中しやすくなります。寮やアパートでは、自炊や掃除、洗濯などの日常生活スキルも身につきます。留学中は安全で快適な環境が大切なので、学校の提携宿泊施設や信頼できる情報をもとに選ぶことをおすすめします。
            </p>

            <p className="text-gray-700">
              During study abroad in Japan, students have several accommodation
              options, including homestays, student dormitories, share houses,
              or private apartments. Homestays provide full immersion in
              Japanese daily life, helping students learn language, culture, and
              etiquette naturally. Dormitories offer the opportunity to build
              friendships and develop teamwork skills through shared living
              spaces.
            </p>

            <p className="text-gray-700">
              Share houses and private apartments give students more privacy and
              independence, which can be ideal for focused study. Living
              independently also allows students to practice cooking, cleaning,
              and managing daily routines. Choosing a safe, comfortable
              accommodation—through school partnerships or trusted sources—is
              essential for a successful study abroad experience.
            </p>
          </div>

          {/* IMAGE */}
          <div className="flex items-stretch h-full">
            <img
              src="/services/download (10).jpeg"
              alt="Accommodation in Japan"
              className="w-full h-full md:h-[500px] rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
