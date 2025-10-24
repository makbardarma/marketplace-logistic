import { motion } from "framer-motion";
import { ArrowRight, Truck, Plane, Shield, MapPin, Users, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Animasi Layer */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10" />

        {/* Floating Box */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-12 h-12 bg-gradient-to-br from-teal-400/20 to-cyan-400/30 rounded-xl border border-teal-400/30 backdrop-blur-sm"
            style={{
              left: `${10 + i * 15}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 180, 360],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 5 + i,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Glowing Dots */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-1 h-1 bg-teal-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: "0 0 10px rgba(20, 184, 166, 0.8)",
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              delay: Math.random() * 3,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Truck & Plane */}
        <motion.div
          className="absolute top-[40%] left-10 text-teal-400"
          animate={{ x: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <Truck className="w-18 h-18 drop-shadow-[0_0_10px_rgba(13,148,136,0.8)]" />
        </motion.div>

        <motion.div
          className="absolute top-[30%] right-50 text-cyan-400 rotate-25"
          animate={{ x: ["0%", "-110%"], y: [0, -40, 0], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <Plane className="w-12 h-12 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
        </motion.div>
        
        {/* Falling Stars */}
{[...Array(15)].map((_, i) => (
  <motion.div
    key={`star-${i}`}
    className="absolute w-[2px] h-[40px] bg-gradient-to-b from-cyan-300 to-transparent rounded-full opacity-70"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
    animate={{
      y: ["-100vh", "100vh"],
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: 3 + Math.random() * 3,
      delay: Math.random() * 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
))}

      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 px-6 mt-20 max-w-4xl mx-auto">
      <motion.h1
  className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  Kirim Barang Cepat
  <br />
  <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
    Transparan
  </span>
  {" "}
  <span className="text-white">dan</span>
  <br />
  <span className="text-teal-400 underline decoration-cyan-400">
    Terpercaya
  </span>
</motion.h1>



        <motion.p
          className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Solusi marketplace logistik digital yang menghubungkan pengirim, perusahaan, dan vendor profesional di seluruh Indonesia.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Link href="/register">
            <Button className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-500 hover:to-cyan-400 text-white px-8 py-6 text-lg shadow-md hover:shadow-teal-500/50 transition-all duration-300">
              Mulai Kirim Sekarang <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>

         <Link href="/products">
  <Button
    variant="outline"
    className="bg-white text-teal-600 border-2 border-white hover:bg-cyan-50 hover:text-cyan-600 px-8 py-6 text-lg font-semibold shadow-md hover:shadow-cyan-500/30 transition-all duration-300"
  >
    Jelajahi Vendor
  </Button>
</Link>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-8 text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[
            { icon: Shield, text: "100% Aman" },
            { icon: MapPin, text: "500+ Kota" },
            { icon: Users, text: "10.000+ Pengguna" },
          ].map((item, i) => (
            <motion.div key={i} className="flex items-center gap-2">
              <item.icon className="w-5 h-5 text-teal-400" />
              <span>{item.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-slate-400 text-sm">Scroll</span>
          <ChevronDown className="w-6 h-6 text-teal-400" />
        </motion.div>
      </div>
    </section>
  );
}
