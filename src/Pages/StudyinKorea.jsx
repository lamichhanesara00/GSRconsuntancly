import React, { useRef, useState } from "react";
import { CheckCircle } from "lucide-react";
import JourneySection from "../Components/CoursesComponents/Korea/Journey";
import KoreaStudySection from "../Components/CoursesComponents/Korea/KoreaStudySection";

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

export default function StudyKorea() {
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

    const whatsappMessage = `Hello Omni Global,%0A%0AI am interested in studying in Korea. Here are my details:%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0APreferred Study: ${preferredStudy}%0AMessage: ${message}%0A%0APlease get in touch with me.`;

    const whatsappURL = `https://wa.me/9779860444420?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");
    form.current.reset();
  };

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="min-h-screen bg-cover bg-center relative"
        style={{ backgroundImage: "url('/Studyinkorea.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-20">
          <div className="text-white space-y-6">
            <h4 className="text-lg font-medium bg-white/20 inline-block px-3 py-1 rounded-full">
              Study in Korea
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
              Start Your Korea Journey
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

      <JourneySection />

      {/* KOREA POSTER IMAGE */}
      <KoreaStudySection />

      {/* REQUIREMENTS */}
      <section className="py-20 px-4 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#002244] mb-4">
            Korea Study Requirements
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
                "TOPIK Level 3–4 for Korean programs",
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
              src="/Studyinkorea.jpeg"
              alt="Study Abroad in Korea"
              className="w-full h-full md:h-[500px] rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* TEXT */}
          <div className="space-y-4 flex flex-col justify-center h-full">
            <h3 className="text-2xl font-bold mb-2 text-[#002244]">
              Study Abroad in Korea
            </h3>
            <h3 className="text-2xl font-bold mb-2 text-[#002244]">
              한국어 / Korean
            </h3>

            <p className="text-gray-700">
              한국에서의 유학은 세계적 수준의 교육, 풍부한 문화, 그리고
              아시아에서 가장 발전한 나라 중 하나인 한국의 최신 기술을 경험할 수
              있는 기회를 학생들에게 제공합니다. 학생들은 자신의 학업 및 진로
              목표에 따라 한국의 대학교, 전문학교 또는 어학 프로그램에 등록할 수
              있습니다.
            </p>

            <p className="text-gray-700">
              학생들은 한국어 또는 영어로 수업에 참여하고, 동아리 활동과 지역
              사회 참여를 통해 문화에 완전히 몰입할 수 있습니다. 일상생활에서는
              대중교통 이용, 쇼핑, 식사, 한국 축제 체험 등을 통해 독립성과
              다문화 이해력을 향상시킬 수 있습니다.
            </p>

            <p className="text-gray-700">
              Studying abroad in Korea provides students with the opportunity to
              experience world-class education, rich culture, and modern
              technology in one of the most advanced countries in Asia. Students
              can enroll in Korean universities, vocational schools, or language
              programs depending on their academic and career goals.
            </p>

            <p className="text-gray-700">
              Students experience full cultural immersion by attending classes
              in Korean or English, participating in club activities, and
              engaging with local communities. Daily life includes navigating
              public transportation, shopping, dining, and experiencing Korean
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
              Accommodation in Korea
            </h3>

            <p className="text-gray-700">
              한국에서의 유학 생활에서는 홈스테이, 기숙사, 쉐어하우스 등 다양한
              숙박 옵션이 있습니다. 홈스테이를 선택하면 한국의 일상생활과 문화를
              자연스럽게 배우면서 언어 능력을 향상시킬 수 있습니다. 기숙사는
              다른 학생들과 공동 생활을 하며 협동심과 사회성을 기를 수 있는
              기회를 제공합니다.
            </p>

            <p className="text-gray-700">
              쉐어하우스나 개인 아파트를 선택하면 더 많은 독립성과 프라이버시를
              확보할 수 있어 학업에 집중하기 좋습니다. 독립적으로 생활하면서
              요리, 청소, 세탁 등 일상생활 능력을 기를 수 있습니다. 안전하고
              편안한 숙소 선택이 성공적인 유학 경험에 중요합니다.
            </p>

            <p className="text-gray-700">
              During study abroad in Korea, students can choose from homestays,
              student dormitories, share houses, or private apartments.
              Homestays provide immersion in daily life, language, and culture,
              while dormitories allow interactions and building friendships with
              other students.
            </p>

            <p className="text-gray-700">
              Share houses and private apartments offer privacy and
              independence, making it easier to focus on studies. Independent
              living also helps students practice daily life skills like
              cooking, cleaning, and laundry. Choosing a safe and comfortable
              accommodation is essential for a successful study abroad
              experience.
            </p>
          </div>

          {/* IMAGE */}
          <div className="flex items-stretch h-full">
            <img
              src="/download (11).jpeg"
              alt="Accommodation in Korea"
              className="w-full h-full md:h-[500px] rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
