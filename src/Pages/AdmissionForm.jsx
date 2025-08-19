// src/Components/AdmissionForm.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function AdmissionForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    guardianName: "",
    guardianContact: "",
    address: "",
    state: "",
    city: "",
    pincode: "",
    courses: [],
    payment: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        const courses = prev.courses.includes(value)
          ? prev.courses.filter((c) => c !== value)
          : [...prev.courses, value];
        return { ...prev, courses };
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Construct WhatsApp message
    const message = `
Admission Form Submission:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Gender: ${formData.gender}
DOB: ${formData.dob}
Guardian: ${formData.guardianName} (${formData.guardianContact})
Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
Courses: ${formData.courses.join(", ")}
Payment Method: ${formData.payment}
    `;
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    // WhatsApp number (replace with your number)
    const whatsappNumber = "9779860444420";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    // Open WhatsApp
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      
      {/* Hero Section */}
      <section className="bg-[#002452] text-white py-24 px-6 text-center rounded-b-3xl shadow-lg">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Admission Form
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Fill out the form below to enroll in our Japanese language courses. We will get back to you shortly with the details.
        </motion.p>
      </section>

      {/* Admission Form Section */}
      <motion.form
        className="w-full max-w-3xl bg-white p-10 rounded-2xl shadow-xl mt-12 mx-auto"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="border p-3 rounded-lg w-full" required />
          <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="border p-3 rounded-lg w-full" required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-3 rounded-lg w-full" required />
          <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="border p-3 rounded-lg w-full" required />
          <select name="gender" value={formData.gender} onChange={handleChange} className="border p-3 rounded-lg w-full" required>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="border p-3 rounded-lg w-full" required />
          <input type="text" name="guardianName" placeholder="Guardian Name" value={formData.guardianName} onChange={handleChange} className="border p-3 rounded-lg w-full" />
          <input type="text" name="guardianContact" placeholder="Guardian Contact" value={formData.guardianContact} onChange={handleChange} className="border p-3 rounded-lg w-full" />
          <input type="text" name="address" placeholder="Full Address" value={formData.address} onChange={handleChange} className="border p-3 rounded-lg w-full md:col-span-2" />
          <input type="text" name="state" placeholder="State" value={formData.state} onChange={handleChange} className="border p-3 rounded-lg w-full" />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="border p-3 rounded-lg w-full" />
          
        </div>

        <div className="mt-6">
          <label className="font-semibold text-[#002452] mb-2 block">Select Courses:</label>
          {[
            "Basic Japanese (N5)",
            "Intermediate Japanese (N4)",
            "Pre-Advance Japanese (N3)",
            "Advance Japanese (N2)",
            "Super Advance Japanese (N1)",
            "Conversation classes in Japanese",
          ].map((course) => (
            <div key={course} className="flex items-center gap-2">
              <input type="checkbox" name="courses" value={course} checked={formData.courses.includes(course)} onChange={handleChange} />
              <span>{course}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <label className="font-semibold text-[#002452] mb-2 block">Payment Method:</label>
          <div className="flex items-center gap-4">
            <label>
              <input type="radio" name="payment" value="Online" checked={formData.payment === "Online"} onChange={handleChange} /> Online
            </label>
            <label>
              <input type="radio" name="payment" value="Offline" checked={formData.payment === "Offline"} onChange={handleChange} /> Offline
            </label>
          </div>
        </div>

        <button type="submit" className="mt-8 w-full bg-[#002452] text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
          Submit
        </button>
      </motion.form>
    </div>
  );
}
