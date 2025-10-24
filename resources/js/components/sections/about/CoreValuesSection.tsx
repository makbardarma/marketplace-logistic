import { motion } from "framer-motion";
import { Heart, Award, Users, Shield } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Kepercayaan",
    description:
      "Membangun kepercayaan dengan transparansi dan kualitas layanan terbaik",
  },
  {
    icon: Award,
    title: "Keunggulan",
    description: "Berkomitmen memberikan solusi logistik terbaik dan inovatif",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    description: "Bekerja sama dengan vendor terpercaya untuk hasil optimal",
  },
  {
    icon: Shield,
    title: "Integritas",
    description: "Menjunjung tinggi kejujuran dan etika dalam setiap transaksi",
  },
];

export default function CoreValuesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl text-slate-900 mb-10 font-semibold">
          Nilai-Nilai Kami
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-10 rounded-2xl transition" />
              <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white mb-4">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg text-slate-900 mb-2 font-medium">{v.title}</h3>
              <p className="text-slate-600 text-sm">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
