import Navbar from "../components/Navbar";
import HomeBanner from "../components/HomeBanner";
import HomeFeatures from "../components/Features";
import HomeCategories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import HomeTrending from "../components/HomeTrending";
import BackSchool from "../components/BackSchool";
import Testimonial from "../components/Testimonial"
import Team from "../components/Team"
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HomeBanner />
      <HomeFeatures />
      <HomeCategories />
      <FeaturedProducts />
      <HomeTrending />
      <Testimonial />
      <BackSchool />
      <Team />
      <Footer />
    </>
  );
}

export default Home;
