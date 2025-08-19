import { Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";
import ServicesPage from "./Pages/ServicesPage";
import CoursesPage from "./Pages/CoursesPage";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/HelperComponents/ScrollToTop";
import Gallery from "./Pages/Gallery"; // Import the Gallery component
import StudyinJapan from "./Pages/StudyinJapan";
import FAQ from "./Pages/FAQ";
import StudyKorea from "./Pages/StudyinKorea";
import WhatsAppButton from "./Components/HelperComponents/WhatsAppButton";
import AdmissionForm from "./Pages/AdmissionForm"; // Import the AdmissionForm component

function App() {
  return (
    <>
    <WhatsAppButton/>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<CoursesPage />} path="/courses" />
        <Route element={<ServicesPage />} path="/services" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<Gallery />} path="/gallery" />
        <Route element={<StudyinJapan />} path="/courses/study-in-japan" />
        <Route element={<FAQ />} path="/faq" />
        <Route element={<StudyKorea />} path="/courses/study-in-korea" />
        <Route element={<AdmissionForm />} path="/admission-form" />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
