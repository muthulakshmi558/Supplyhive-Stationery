// components/Features.jsx
import Img1 from "../assets/images/home_feature1.png";
import Img2 from "../assets/images/home_feature2.png";
import Img3 from "../assets/images/home_feature3.png";

const HomeFeatures = () => {
  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          Essential Stationery, Exceptional Supply
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          From pens to paper, we deliver quality tools that power classrooms,
          offices, and creativity. Bulk pricing, reliable service, and everything
          your workspace needs—right at your fingertips.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img1}
              alt="Stationery 1"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img2}
              alt="Stationery 2"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img3}
              alt="Stationery 3"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFeatures;
