// components/Features.jsx
import Img1 from "../assets/images/home_trending1.png";
import Img2 from "../assets/images/home_trending2.png";
import Img3 from "../assets/images/home_trending3.png";
import Img4 from "../assets/images/home_trending4.png";
import Img5 from "../assets/images/home_trending5.png";
import Img6 from "../assets/images/home_trending6.png";

const HomeTrending = () => {
  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          Trending
        </h2>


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
                {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img4}
              alt="Stationery 1"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img5}
              alt="Stationery 2"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Card 6 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={Img6}
              alt="Stationery 3"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeTrending;
