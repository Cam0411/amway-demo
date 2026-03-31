import { motion } from "motion/react";
import { SmallGlow } from "./VisualElements";

export const CTASection = ({ onOpenContact }: { onOpenContact: () => void }) => {
  return (
    <section className="py-20 md:py-32 bg-mesh relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-primary rounded-[2rem] md:rounded-[5rem] p-8 md:p-24 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,26,57,0.4)]">
          {/* Scattered Glows for CTA */}
          <SmallGlow top="-10%" left="-10%" size={500} delay={0} opacity={0.3} />
          <SmallGlow top="60%" left="10%" size={400} delay={2} opacity={0.2} />
          <SmallGlow top="10%" left="70%" size={600} delay={1} opacity={0.3} />
          <SmallGlow top="70%" left="80%" size={450} delay={3} opacity={0.2} />

          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-7xl font-black text-white mb-6 md:mb-10 tracking-tighter leading-[0.85]"
            >
              Nâng tầm <br /> <span className="text-gradient-light">Sống khỏe</span>
            </motion.h2>
            <p className="text-base md:text-xl text-blue-100/60 font-medium max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed">
              Hãy để eSpring™ chăm sóc sức khỏe gia đình bạn bằng nguồn nước tinh khiết nhất mỗi ngày.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <button 
                onClick={onOpenContact}
                className="bg-primary text-white px-6 md:px-10 py-3.5 md:py-5 rounded-xl md:rounded-[2rem] text-base md:text-xl font-black hover:scale-105 transition-all shadow-[0_20px_40px_rgba(59,130,246,0.4)]"
              >
                Mua ngay
              </button>
              <button 
                onClick={onOpenContact}
                className="glass text-white px-6 md:px-10 py-3.5 md:py-5 rounded-xl md:rounded-[2rem] text-base md:text-xl font-black hover:bg-white/10 transition-all"
              >
                Tìm hiểu thêm
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
