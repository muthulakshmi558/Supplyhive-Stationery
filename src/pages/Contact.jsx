import Navbar from "../components/Navbar";
import ContactBanner from "../components/ContactBanner";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import ContactMap from "../components/ContactMap";
import ContactSection from "../components/ContactSection";

function Contact() {
  return (
    <>
      <Navbar />
      <ContactBanner />
      <ContactSection />
      <ContactMap />
      <ContactForm />
      <Footer />
    </>
  );
}

export default Contact;
