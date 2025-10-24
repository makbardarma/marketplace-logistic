import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-teal-900 via-teal-800 to-cyan-800 text-white overflow-hidden">
      {/* Light Glow Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/3 w-96 h-96 bg-teal-500/40 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Siap Mengirim Paket Anda?
        </motion.h2>
        <motion.p
          className="text-lg text-slate-200 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Bergabunglah dengan ribuan pengguna yang sudah mempercayai LogiMarket
        </motion.p>

        <Link href="/register">
          <Button className="bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 text-white text-lg font-medium shadow-lg px-8 py-6 rounded-xl transition-all duration-300">
            Daftar Sekarang Gratis
          </Button>
        </Link>
      </div>
    </section>
  );
}
