// src/components/Teams.jsx
import React from "react";

const teamMembers = [
  {
    name: "Lily Gomez",
    role: "Founder",
    img: "/image/Personas/Mujer1.png",
    color: "bg-[#FDD65B]",
  },
  {
    name: "Dm Lincoln",
    role: "Co-Founder",
    img: "/image/Personas/Varon1.png",
    color: "bg-[#01715C]",
  },
  {
    name: "Serena Mei",
    role: "Manager",
    img: "/image/Personas/Mujer2.png",
    color: "bg-[#FDD65B]",
  },
  {
    name: "Abdel Latif",
    role: "Superviser",
    img: "/image/Personas/Varon2.png",
    color: "bg-[#01715C]",
  },
];

const Teams = () => {
  return (
    <section className="py-16 bg-[#FAF7F2]">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Our Team</h2>
        <div className="w-16 h-1 bg-gray-400 mx-auto mt-2"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 md:px-20">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex flex-col items-center text-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-48 h-48 rounded-full object-cover -mt-4"
                />
              <h3 className="mt-6 text-xl font-semibold text-gray-800">
                {member.name}
              </h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
        ))}
        </div>
    </section>
  );
};

export { Teams };
