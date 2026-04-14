import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8 }
};

export default function DancePortfolio() {
  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-white selection:text-black">
      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-950 opacity-80" />

        <motion.div {...fadeUp} className="relative z-10">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            Radhika Chauthaiwale
          </h1>

          <p className="mt-4 text-xl text-gray-400">Kathak Artist | Performer</p>

          <p className="mt-4 max-w-2xl mx-auto text-gray-500 text-center">
            I am a Kathak dancer based in Ahmedabad since 2022, training under Sanjukta Sinha ji and performing with Sanjukta Sinha Dance Company. Prior to this, I completed my Visharad in my hometown, Nagpur. I am passionate about exploring other dance disciplines to deepen my understanding of the body and expand my artistic vocabulary. I believe classical dance has the power to transform and connect when its movements, stories, music and visuals are made accessible to contemporary audiences. My goal is to contribute to that evolution and inspire even one young girl in the audience to dream or dance.
          </p>
        </motion.div>
      </section>

      {/* JAHAN E KHUSRAU */}
      <section className="py-32 px-6 bg-gray-950">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-6">Jahan-e-Khusrau</h2>
          <p className="text-gray-400 mb-4">
            Performed at India’s premier Sufi festival in the presence of the Hon. Prime Minister.
          </p>
          <p className="text-gray-500">Purana Qila, Delhi | February 2025 & March 2026</p>

          <div className="mt-12 h-96 bg-gray-800 rounded-3xl flex items-center justify-center">
            Add Cinematic Visual
          </div>
        </motion.div>
      </section>

      {/* NMACC */}
      <section className="py-32 px-6">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-12">NMACC</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-gray-900 rounded-3xl">
              <h3 className="text-xl font-semibold">LEELA</h3>
              <p className="text-gray-400 mt-2">Studio Theatre | Mumbai | December 2023</p>
            </div>

            <div className="p-6 bg-gray-900 rounded-3xl">
              <h3 className="text-xl font-semibold">NOOR</h3>
              <p className="text-gray-400 mt-2">Studio Theatre | Mumbai | December 2025</p>
              <p className="text-gray-500 mt-2">Invited by Pia Sutaria</p>
            </div>
          </div>

          <div className="mt-12 h-96 bg-gray-800 rounded-3xl flex items-center justify-center">
            Add NMACC Visuals
          </div>
        </motion.div>
      </section>

      {/* LEELA */}
      <section className="py-32 px-6 bg-gray-950">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-12">LEELA Production</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Premiere | Ahmedabad | September 2023",
              "Vrindavan | November 2023",
              "ISKCON | Mumbai | July 2024",
              "Kamani Auditorium | Delhi | September 2025",
              "Konark Festival | December 2025",
              "Food for Thought Festival | Ahmedabad | November 2025"
            ].map((item, i) => (
              <div key={i} className="p-6 bg-gray-900 rounded-3xl">
                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 h-96 bg-gray-800 rounded-3xl flex items-center justify-center">
            Add Leela Visuals
          </div>
        </motion.div>
      </section>

      {/* SOLO */}
      <section className="py-32 px-6">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-12">Solo Performances</h2>

          <div className="space-y-6">
            <div className="p-6 bg-gray-900 rounded-3xl">
              3rd Prize – JG Classical Dance Competition | Ahmedabad | April 2025
            </div>
            <div className="p-6 bg-gray-900 rounded-3xl">
              2nd Prize – Alaknanda Institute | Professional Solo Kathak | October 2025
            </div>
            <div className="p-6 bg-gray-900 rounded-3xl">
              ANASS India Festival – Solo Performance | April 2026
            </div>
          </div>
        </motion.div>
      </section>

      {/* RESIDENCY */}
      <section className="py-32 px-6 bg-gray-950">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-12">Ahmedabad Dance Residency</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {["2023", "2024", "2025", "2026"].map((year) => (
              <div key={year} className="p-6 bg-gray-900 rounded-3xl text-center">
                <h3 className="text-xl">{year}</h3>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* BAITHAK */}
      <section className="py-32 px-6">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-semibold mb-6">Baithak Performances</h2>
          <p className="text-gray-400">Traditional intimate performances under SSDC</p>

          <div className="mt-12 h-96 bg-gray-800 rounded-3xl flex items-center justify-center">
            Add Baithak Visuals
          </div>
        </motion.div>
      </section>

      {/* INSTAGRAM WORLD CLASS */}
      <section className="py-32 px-6 bg-gray-950 text-center overflow-hidden">
        <h2 className="text-5xl font-semibold mb-6">Instagram</h2>
        <p className="text-gray-400 mb-12">Live performance moments & behind the scenes</p>

        <div className="flex gap-6 overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {[
            "https://www.instagram.com/p/DGv35mMTPJj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
            "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4",
            "https://images.unsplash.com/photo-1521334884684-d80222895322",
            "https://images.unsplash.com/photo-1497032205916-ac775f0649ae",
            "https://images.unsplash.com/photo-1520975922284-9fbdc6d9f1c1"
          ].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="min-w-[320px] h-[420px] relative rounded-3xl overflow-hidden flex-shrink-0 snap-start"
            >
              <img src={img} className="w-full h-full object-cover" loading="lazy" />

              <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition duration-300 flex items-center justify-center">
                <a
                  href="https://www.instagram.com/radhikachauthaiwale?igsh=MTl6M21kdnIzdmYzNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white border px-5 py-2 rounded-full"
                >
                  View Post
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <a href="https://www.instagram.com/radhikachauthaiwale?igsh=MTl6M21kdnIzdmYzNA==" target="_blank" rel="noopener noreferrer">
            <button className="px-10 py-4 border border-white rounded-full text-lg hover:scale-105 transition">
              Explore Instagram
            </button>
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-32 px-6 text-center">
        <motion.div {...fadeUp}>
          <h2 className="text-5xl font-semibold mb-6">Bookings</h2>
          <p className="text-gray-400">Available for festivals, productions & curated performances</p>
          <p className="mt-4">radhikachauthaiwale@gmail.com</p>
          <p>+91 9356764936</p>

          <a href="https://wa.me/919356764936" target="_blank" rel="noopener noreferrer">
            <button className="mt-8 px-10 py-4 bg-white text-black rounded-full text-lg hover:scale-105 transition">
              Check Availability
            </button>
          </a>
        </motion.div>
      </section>
    </div>
  );
}