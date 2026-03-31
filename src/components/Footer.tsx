import { Droplets } from "lucide-react";
import { SmallGlow } from "./VisualElements";

export const Footer = ({ onOpenContact }: { onOpenContact: () => void }) => {
  return (
    <footer className="bg-primary/90 text-white py-20 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-400 to-primary"></div>
      
      {/* Scattered Footer Glows */}
      <SmallGlow top="-10%" left="5%" size={400} delay={0} opacity={0.15} />
      <SmallGlow top="60%" left="10%" size={300} delay={2} opacity={0.1} />
      <SmallGlow top="10%" left="75%" size={450} delay={1} opacity={0.15} />
      <SmallGlow top="70%" left="80%" size={350} delay={3} opacity={0.1} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 mb-20 md:mb-32">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-4xl md:text-5xl font-black mb-6 md:mb-10 tracking-tighter flex items-center">
              <Droplets className="mr-3 md:mr-4 text-primary w-8 h-8 md:w-10 md:h-10" />
              eSpring™
            </h3>
            <p className="text-blue-100/40 text-lg md:text-xl font-medium max-w-md leading-relaxed">
              Sứ mệnh mang nguồn nước tinh khiết nhất đến mọi gia đình Việt. Công nghệ dẫn đầu, sức khỏe bền lâu.
            </p>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-[0.4em] text-[10px] md:text-xs text-gradient-light mb-6 md:mb-10">Sản phẩm</h4>
            <ul className="text-blue-100/60 text-base md:text-lg font-bold space-y-4 md:space-y-6">
              <li onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">SKU 122940 - Van chia</li>
              <li onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">SKU 122941 - Kèm vòi</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bảo hành 5 năm</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-[0.4em] text-[10px] md:text-xs text-gradient-light mb-6 md:mb-10">Liên hệ</h4>
            <div className="text-blue-100/60 text-base md:text-lg font-bold space-y-4 md:space-y-6">
              <p onClick={onOpenContact} className="hover:text-white cursor-pointer">Hotline: 1800 XXXX</p>
              <p onClick={onOpenContact} className="hover:text-white cursor-pointer">Email: support@amway.vn</p>
              <p>TP. Hồ Chí Minh, Việt Nam</p>
            </div>
          </div>
        </div>
        <div className="pt-12 md:pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
          <p className="text-blue-300/20 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-center md:text-left">© 2026 eSpring New Water Purifier. All rights reserved.</p>
          <div className="flex space-x-8 md:space-x-12 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-blue-300/20">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
