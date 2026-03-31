import { useState, useEffect } from "react";
import { Droplets, Menu, X } from "lucide-react";

export const Navbar = ({ onOpenContact }: { onOpenContact: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = ["Công nghệ", "Tiêu chuẩn", "Chi phí", "Kết nối"];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 py-4 ${isScrolled ? "bg-white/80 backdrop-blur-xl shadow-lg" : "bg-white shadow-sm"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-primary flex items-center">
          <Droplets className="mr-2 text-primary" />
          eSpring™
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-10">
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => {
              const id = item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
              return (
                <a 
                  key={item} 
                  href={`#${id}`} 
                  onClick={(e) => handleSmoothScroll(e, id)}
                  className="text-sm font-bold uppercase tracking-widest text-primary/80 hover:text-primary transition-all hover:tracking-[0.2em]"
                >
                  {item}
                </a>
              );
            })}
          </div>
          
          <button 
            onClick={onOpenContact}
            className="hidden sm:block bg-primary text-white px-6 md:px-8 py-2 md:py-3 text-[10px] md:text-xs font-black tracking-[0.2em] hover:bg-primary/80 transition-all rounded-full shadow-lg hover:shadow-primary/40 whitespace-nowrap"
          >
            TƯ VẤN NGAY
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-menu"
          className="md:hidden glass absolute top-full left-0 w-full border-t border-primary/10 py-8 px-6 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <nav aria-label="Mobile navigation">
            <ul className="space-y-6">
              {navItems.map((item) => {
                const id = item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
                return (
                  <li key={item}>
                    <a 
                      href={`#${id}`} 
                      onClick={(e) => handleSmoothScroll(e, id)}
                      className="block text-lg font-black uppercase tracking-widest text-primary"
                    >
                      {item}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenContact();
            }}
            className="w-full bg-primary text-white py-4 text-xs font-black tracking-[0.2em] rounded-full shadow-lg"
          >
            TƯ VẤN NGAY
          </button>
        </div>
      )}
    </nav>
  );
};
