// components/Footer.jsx
import playstore from "../assets/images/playstore.png";
import appstore from "../assets//images/appstore.png";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Row 1: Logo + Title */}
        <div className="flex items-center space-x-3 justify-center mb-10">
          {/* Logo - neenga potukanum */}
          <img src="./src/assets//images/logo.png" alt="Logo" className="w-12 h-12" />
          <h2 className="text-2xl font-bold text-black">SupplyHive</h2>
        </div>

        {/* Row 2: 5 Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center md:text-left mb-10">
          {/* Company */}
          <div>
            <h3 className="font-semibold text-black mb-3">Company</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>About us</li>
              <li>Supplyhive corporate</li>
              <li>Careers</li>
              <li>Team</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-black mb-3">Contact us</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Help & Support</li>
              <li>Partner with us</li>
              <li>Ride with us</li>
            </ul>
          </div>

          {/* Available in */}
          <div>
            <h3 className="font-semibold text-black mb-3">Available in</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Coimbatore</li>
              <li>Bengaluru</li>
              <li>Chennai</li>
              <li>Kolkata</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-black mb-3">Legal</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Terms & Conditions</li>
              <li>Cookie policy</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold text-black mb-3">Information</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Location</li>
              <li>Email</li>
              <li>Social Media</li>
            </ul>
          </div>
        </div>

        {/* Row 3: App Store Buttons */}
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
          <img src={playstore} alt="Google Play" className="h-12 cursor-pointer" />
          <img src={appstore} alt="App Store" className="h-12 cursor-pointer" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
