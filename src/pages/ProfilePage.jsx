// src/pages/ProfilePage.jsx
import { Github } from "lucide-react"; // 1. Import ikon GitHub

export default function ProfilePage() {
  const teamMembers = [
    {
      name: "MUSTOFA AHMAD RUSLI",
      nim: "21120123120034",
      githubUsername: "monstera77",
    },
    {
      name: "GYDA MARVA ADRIONO",
      nim: "21120123140043",
      githubUsername: "GydaAdriono",
    },
    {
      name: "DZAKI EKA ATMAJA",
      nim: "21120123130068",
      githubUsername: "zaakiea",
    },
    {
      name: "RADHITO PRAMUDYA ADRIE",
      nim: "21120123120004",
      githubUsername: "Sh1r0uuu",
    },
  ];

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          Kelompok 25 Praktikum PPB
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <ul className="space-y-4">
            {teamMembers.map((member, index) => (
              <li
                key={index}
                // 2. Gunakan flexbox untuk mengatur tata letak
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={`https://github.com/${member.githubUsername}.png`}
                    alt={`Foto ${member.name}`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      {member.name}
                    </h2>
                    <p className="text-gray-600">{member.nim}</p>
                  </div>
                </div>

                {/* 3. Tambahkan link dan logo GitHub */}
                <a
                  href={`https://github.com/${member.githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-800 transition-colors"
                  aria-label={`${member.name}'s Github Profile`}
                >
                  <Github size={28} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
