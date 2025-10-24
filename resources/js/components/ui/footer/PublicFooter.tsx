import { Link } from "@inertiajs/react";
import {
  Package,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function PublicFooter() {
  return (
    <footer className="bg-gradient-to-r from-cyan-600 via-cyan-600 to-cyan-500 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* === Brand Section === */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-heading font-bold text-xl mb-4"
            >
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <span>LogiMarket</span>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Platform marketplace logistik digital yang menghubungkan shipper
              dengan vendor pengiriman terpercaya.
            </p>

            {/* === Social Media === */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
{/* === Menu Cepat === */}
<div>
  <h3 className="font-heading font-semibold text-lg mb-4 text-white">
    Menu Cepat
  </h3>
 <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
    <li>
      <Link
        href="/"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Beranda
      </Link>
    </li>
    <li>
      <Link
        href="/tentang"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Tentang Kami
      </Link>
    </li>
    <li>
      <Link
        href="/layanan"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Layanan
      </Link>
    </li>
    <li>
      <Link
        href="/produk"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Produk
      </Link>
    </li>
    <li>
      <Link
        href="/informasi"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Informasi
      </Link>
    </li>
    <li>
      <Link
        href="/kontak"
        className="text-white/80 hover:text-white text-sm transition-all"
      >
        Hubungi Kami
      </Link>
    </li>
  </ul>
</div>


          {/* === Layanan Kami === */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Layanan Kami
            </h3>
            <ul className="space-y-2">
              <li>
                <span className="text-white/80 text-sm">
                  Same Day Delivery
                </span>
              </li>
              <li>
                <span className="text-white/80 text-sm">Next Day Delivery</span>
              </li>
              <li>
                <span className="text-white/80 text-sm">Regular Delivery</span>
              </li>
              <li>
                <span className="text-white/80 text-sm">Cargo Besar</span>
              </li>
            </ul>
          </div>

          {/* === Kontak Kami === */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Hubungi Kami
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">
                  Jl. Logistik No. 123<br />Jakarta Selatan, 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-white/80 text-sm">
                  +62 21 1234 5678
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-white/80 text-sm">
                  info@logimarket.id
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* === Copyright === */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-white/70 text-sm">
            © {new Date().getFullYear()} LogiMarket. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
