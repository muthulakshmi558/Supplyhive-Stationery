import Navbar from "../components/Navbar";
import AuthForm from "../components/RegistrationForm";
import Footer from "../components/Footer";
import AuthBanner from "../components/AuthBanner";
function LoginPage() {
  return (
    <>
      <Navbar />
      <AuthBanner />
        <AuthForm />
      <Footer />
    </>
  );
}

export default LoginPage;
