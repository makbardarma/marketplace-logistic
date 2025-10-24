import { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  { label: "Beranda", labelEn: "Home", path: "/" },
  { label: "Tentang Kami", labelEn: "About Us", path: "/about" },
  { label: "Layanan", labelEn: "Services", path: "/services" },
  { label: "Produk", labelEn: "Products", path: "/products" },
  { label: "Informasi", labelEn: "News", path: "/news" },
  { label: "Hubungi Kami", labelEn: "Contact", path: "/contact" },
];

export default function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"id" | "en">("id");
  const { url } = usePage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "id" ? "en" : "id"));

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/10 backdrop-blur-md shadow-md"
          : "bg-transparent-dark"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-3 py-1.5 rounded-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg lg:text-xl font-semibold tracking-tight">
                LogiMarket
              </span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {menuItems.map((item, index) => {
              const isActive = url === item.path;
              return (
                <Link key={item.path} href={item.path} className="relative group">
                  <motion.span
                    className={`text-[15px] font-medium transition-all duration-300 ${
                      isActive
                        ? "text-sky-400"
                        : "text-white hover:text-sky-400"
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    {language === "id" ? item.label : item.labelEn}
                  </motion.span>

                  {/* underline aktif */}
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-400 rounded-full"
                      layoutId="underline"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  {/* underline hover animasi */}
                  {!isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
          <Button
  variant="ghost"
  size="sm"
  onClick={toggleLanguage}
  className="bg-white text-black hover:bg-white active:bg-white border border-gray-200 shadow-sm transition-all duration-300 flex items-center"
>
  <Globe className="w-4 h-4 mr-2 text-black" />
  {language === "id" ? "🇮🇩" : "🇺🇸"}
</Button>


            <Link href="/login">
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Register
              </Button>
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-200 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-gray-900/90 backdrop-blur-md border-t border-gray-700"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-3">
              {menuItems.map((item) => {
                const isActive = url === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "hover:bg-blue-100 text-blue-700"
                    }`}
                  >
                    {language === "id" ? item.label : item.labelEn}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-gray-700 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleLanguage}
                  className="w-full text-black bg-white/90"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === "id" ? "🇮🇩 Indonesia" : "🇺🇸 English"}
                </Button>
                <Link href="/login" className="block">
                  <Button
                    size="sm"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register" className="block">
                  <Button
                    size="sm"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Register
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
