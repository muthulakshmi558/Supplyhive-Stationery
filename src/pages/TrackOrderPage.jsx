import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrackOrder from "../components/TrackOrder";
import TrackorderBanner from "../components/TrackOrderBanner";


function TrackOrderPage() {
  return (
    <>
      <Navbar />
      <TrackorderBanner />
      <TrackOrder />
      <Footer />
    </>
  );
}

export default TrackOrderPage;
