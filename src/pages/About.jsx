import React from "react";

const About = () => {
  const stats = [
    { id: 1, number: "10K+", label: "Happy Customers" },
    { id: 2, number: "500+", label: "Premium Products" },
    { id: 3, number: "5+", label: "Years Experience" },
    { id: 4, number: "25+", label: "Countries Shipping" },
  ];

  const teamMembers = [
    {
      id: 1,
      name: "John Carter",
      role: "Founder & CEO",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Emily Stone",
      role: "Creative Director",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Michael Lee",
      role: "Marketing Head",
      img: "https://randomuser.me/api/portraits/men/46.jpg",
    },
  ];

  return (
    <div className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="bg-gray-100 py-24 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          About FOREVER
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          We create timeless fashion that blends elegance, comfort, and modern trends.
        </p>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              FOREVER started with a simple idea — to design clothing that never
              goes out of style. Our journey began as a small online store with
              a passion for premium fashion.
            </p>
            <p className="text-gray-600">
              Today, we proudly serve thousands of customers worldwide,
              delivering quality, comfort, and confidence in every piece.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
              alt="Fashion Brand"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item) => (
            <div key={item.id}>
              <h3 className="text-3xl font-bold">{item.number}</h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Mission & Vision
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-8 bg-gray-100 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To deliver premium fashion at affordable prices while maintaining
              the highest standards of quality and sustainability.
            </p>
          </div>

          <div className="p-8 bg-gray-100 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To become a globally recognized fashion brand that empowers
              individuals through style and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Meet Our Team</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition duration-300"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-24 h-24 mx-auto rounded-full mb-6 object-cover"
                />
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Join The FOREVER Journey
        </h2>
        <p className="text-gray-600 mb-8">
          Discover our latest collections and experience fashion that truly lasts forever.
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition duration-300">
          Explore Collection
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 FOREVER. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default About;
