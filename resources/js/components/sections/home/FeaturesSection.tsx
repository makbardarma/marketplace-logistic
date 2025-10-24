import { motion } from "framer-motion";
import { TrendingUp, Package, MapPin, Shield } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Bandingkan Vendor",
    description:
      "Pilih vendor terbaik dengan perbandingan harga dan rating real-time",
    color: "from-teal-600 to-teal-700",
  },
  {
    icon: Package,
    title: "Estimasi Real-Time",
    description:
      "Dapatkan estimasi biaya dan waktu pengiriman secara akurat",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description:
      "Lacak paket Anda secara real-time dengan GPS tracking",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Pembayaran Aman",
    description:
      "Sistem pembayaran terenkripsi dan terpercaya",
    color: "from-slate-700 to-slate-800",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-white via-slate-50 to-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Mengapa Pilih{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              LogiMarket
            </span>
            ?
          </h2>
          <p className="mt-3 text-slate-600 text-lg">
            Platform logistik terlengkap dengan fitur canggih untuk kemudahan Anda
          </p>
        </motion.div>

        {/* Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center border border-slate-100"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 bg-gradient-to-br ${feature.color} text-white shadow-md`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
