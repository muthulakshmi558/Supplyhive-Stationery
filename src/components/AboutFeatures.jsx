// components/Features.jsx
import Img1 from "../assets/images/home_trending3.png";
import Img2 from "../assets/images/notes.png";
import Img3 from "../assets/images/notebookpencil.png";

const AboutFeatures = () => {
  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          "Smart Supplies fro Bright Future."
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          We Provide quality stationary and school supplies to support learning,creativity,and organization. From classrooms to home desks, we're here to help students and educators stay prepared and inspired. 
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

export default AboutFeatures;
