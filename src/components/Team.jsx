// components/Team.jsx
import team1 from "../assets/images/seth_rollins.png";
import team2 from "../assets/images/manager.png";
import team3 from "../assets/images/shop_keeper.png";

const Team = () => {
  const members = [
    {
      img: team1,
      name: "Seth Rollins",
      role: "Shop Owner",
    },
    {
      img: team2,
      name: "Seth Rollins",
      role: "Manager",
    },
    {
      img: team3,
      name: "Seth Rollins",
      role: "Shop Keeper",
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl font-bold text-black mb-4">The Team</h2>
        <p className="text-gray-600 mb-10 max-w-3xl mx-auto">
          Our team is a dedicated group of professionals passionate about
          delivering quality stationery in bulk with efficiency and care. With
          expertise in sourcing, logistics, and customer service, we ensure
          every order meets the highest standards.
        </p>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center shadow-md rounded-lg p-4 bg-white"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-64 h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-bold text-lg text-black">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
