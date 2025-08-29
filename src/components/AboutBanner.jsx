import BannerImg from "../assets/images/about_banner.png"; 

const HomeBanner = () => {
  return (
    <section className="w-full bg-white py-6">
      <div className="max-w-7xl mx-auto px-4">
        <img
          src={BannerImg}
          alt="Stationery Banner"
          className="w-full h-auto  object-cover"
        />
      </div>
    </section>
  );
};

export default HomeBanner;
