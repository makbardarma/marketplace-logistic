import { motion } from "framer-motion";
import { Package, Users, MapPin, CheckCircle } from "lucide-react";

const steps = [
  { step: "1", title: "Buat Pesanan", icon: Package },
  { step: "2", title: "Pilih Vendor", icon: Users },
  { step: "3", title: "Lacak Pengiriman", icon: MapPin },
  { step: "4", title: "Barang Sampai", icon: CheckCircle },
];

export default function WorkflowSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Cara Kerja{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              LogiMarket
            </span>
          </h2>
          <p className="text-slate-600 text-lg">
            Proses pengiriman yang mudah dan cepat dalam 4 langkah
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-teal-600 via-cyan-500 to-teal-600" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
            {steps.map((item, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="relative w-24 h-24 mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-600 to-cyan-500 rounded-full blur-xl opacity-40" />
                  <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <item.icon className="w-10 h-10 text-teal-600" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-slate-900">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
