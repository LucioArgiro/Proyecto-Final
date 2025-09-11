// src/components/Teams.jsx
import React from "react";

const teamMembers = [
  {
    name: "Lily Gomez",
    role: "Founder",
    img: "/lily.png", // pon aquí tu imagen local en /src/assets
    color: "bg-yellow-400",
  },
  {
    name: "Dm Lincoln",
    role: "Co-Founder",
    img: "/lincoln.png",
    color: "bg-green-700",
  },
  {
    name: "Serena Mei",
    role: "Manager",
    img: "/serena.png",
    color: "bg-yellow-400",
  },
  {
    name: "Abdel Latif",
    role: "Superviser",
    img: "/abdel.png",
    color: "bg-green-700",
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
            {/* Círculo + líneas decorativas */}
            <div className="relative">
              <div
                className={`w-40 h-40 rounded-full flex items-center justify-center ${member.color}`}
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-36 h-36 rounded-full object-cover border-4 border-[#FAF7F2]"
                />
              </div>

              {/* Líneas curvas a los lados */}
              <div className="absolute top-1/2 -left-6 w-6 h-20 border-l-4 border-transparent border-yellow-400 rounded-full -translate-y-1/2"></div>
              <div className="absolute top-1/2 -right-6 w-6 h-20 border-l-4 border-transparent border-yellow-400 rounded-full -translate-y-1/2"></div>
            </div>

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

export {Teams}
