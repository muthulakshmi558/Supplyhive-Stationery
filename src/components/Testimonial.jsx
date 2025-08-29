// components/Testimonial.jsx
import customerImg from "../assets/images/user.png"; // 🖼️ image variable

const Testimonial = () => {
  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl font-bold text-black mb-2">
          Customer Testimonial
        </h2>
        <p className="text-gray-600 mb-6">
          Bulk Stationery. Better Prices. <br /> Smarter Supply.
        </p>

        {/* Customer Image */}
        <div className="flex justify-center mb-4">
          <img
            src={customerImg}
            alt="Customer"
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"
          />
        </div>

        {/* Testimonial Text */}
        <p className="text-gray-800 italic mb-4">
          "Working with SupplyHive has been a game-changer for my store. The
          quality of the stationery is consistently high, prices are
          competitive, and orders always arrive on time—making it easy to keep
          my shelves stocked and customers happy."
        </p>

        {/* Name + Role */}
        <h3 className="font-bold text-black">Priya M</h3>
        <p className="text-gray-600 text-sm">Retail shop Owner</p>
      </div>
    </section>
  );
};

export default Testimonial;
