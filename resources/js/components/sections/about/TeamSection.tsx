import { motion } from "framer-motion";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";

const team = [
  {
    name: "Andi Wijaya",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
  },
  {
    name: "Sarah Rahman",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
  },
  {
    name: "Budi Santoso",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
  },
  {
    name: "Linda Kusuma",
    role: "Head of Marketing",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
  },
];

export default function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl text-slate-900 mb-4">Tim Kami</h2>
        <p className="text-lg text-slate-600 mb-12">
          Dipimpin oleh para profesional berpengalaman di bidang logistik dan teknologi
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((m, i) => (
            <motion.div
              key={i}
              className="text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative inline-block mb-4">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full blur-lg opacity-0 group-hover:opacity-40 transition"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <ImageWithFallback
                  src={m.image}
                  alt={m.name}
                  className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg group-hover:scale-110 transition-transform"
                />
              </div>
              <h3 className="text-lg text-slate-900 mb-1">{m.name}</h3>
              <p className="text-slate-600">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
