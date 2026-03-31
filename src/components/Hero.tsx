import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Leaf } from "lucide-react";
import { FloatingDroplet, SmallGlow } from "./VisualElements";

export const Hero = ({ onOpenContact }: { onOpenContact: () => void }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 8000); // 8 seconds per slide
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[calc(100dvh-80px)] flex items-center overflow-hidden bg-white py-12 lg:py-0">
      <div className="absolute inset-0 z-0">
        {/* Scattered Glows */}
        <SmallGlow top="10%" left="5%" size={400} delay={0} opacity={0.4} />
        <SmallGlow top="60%" left="15%" size={300} delay={2} opacity={0.3} />
        <SmallGlow top="20%" left="75%" size={500} delay={1} opacity={0.5} />
        <SmallGlow top="70%" left="80%" size={350} delay={3} opacity={0.3} />
        <SmallGlow top="40%" left="45%" size={600} delay={4} opacity={0.2} />

        <FloatingDroplet left="5%" top="20%" delay={0} size={100} />
        <FloatingDroplet left="85%" top="15%" delay={2} size={150} />
        <FloatingDroplet left="50%" top="70%" delay={4} size={80} />
        
        {/* Floating Glass for Wow factor */}
        <motion.img
          src="https://ik.imagekit.io/39wvgoqre/Group%2060.png"
          className="absolute top-[20%] left-[5%] w-32 h-32 object-contain opacity-20 blur-[2px] pointer-events-none z-0"
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative w-full grid grid-cols-1 grid-rows-1">
        {/* Slide 1: Hero Content */}
        <motion.div
          initial={false}
          animate={{ 
            opacity: currentSlide === 0 ? 1 : 0,
            pointerEvents: currentSlide === 0 ? "auto" : "none",
            zIndex: currentSlide === 0 ? 20 : 10
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="col-start-1 row-start-1 relative w-full py-12 lg:py-0 flex items-center"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full relative z-20">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={currentSlide === 0 ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-30"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={currentSlide === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <span className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-[11px] font-black tracking-[0.4em] uppercase mb-8 border border-primary/20 backdrop-blur-sm">
                  New Generation 2026
                </span>
              </motion.div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-primary mb-4 md:mb-6 tracking-tighter leading-[0.85]">
                Nước sạch <br />
                <span className="text-gradient">Tinh khiết</span>
              </h1>
              <p className="text-base md:text-lg text-primary/70 mb-6 md:mb-8 max-w-lg font-medium leading-relaxed">
                Trải nghiệm đỉnh cao công nghệ lọc nước với eSpring™. Sự kết hợp hoàn hảo giữa thẩm mỹ và hiệu năng vượt trội.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8 md:mb-12">
                <button 
                  onClick={onOpenContact}
                  className="bg-primary text-white px-8 md:px-10 py-3 md:py-4 text-xs font-black tracking-[0.3em] hover:bg-primary/90 transition-all rounded-full shadow-xl hover:shadow-primary/40 uppercase"
                  aria-label="Mua ngay máy lọc nước eSpring"
                >
                  MUA NGAY
                </button>
                <button 
                  onClick={onOpenContact}
                  className="border-2 border-primary/20 text-primary px-8 md:px-10 py-3 md:py-4 text-xs font-black tracking-[0.3em] hover:bg-primary/5 transition-all rounded-full uppercase"
                  aria-label="Tìm hiểu thêm về sản phẩm"
                >
                  TÌM HIỂU THÊM
                </button>
              </div>

              <div className="flex flex-wrap gap-6 md:gap-10">
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all transform group-hover:-translate-y-1">
                    <ShieldCheck className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-black text-sm tracking-wide text-primary">Bảo vệ 24/7</span>
                    <span className="text-xs text-primary/50 font-bold uppercase tracking-widest">An tâm tuyệt đối</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all transform group-hover:-translate-y-1">
                    <Leaf className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-black text-sm tracking-wide text-primary">Eco-Friendly</span>
                    <span className="text-xs text-primary/50 font-bold uppercase tracking-widest">Bền vững tương lai</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={currentSlide === 0 ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.9, x: 30 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex justify-center lg:justify-end z-20 mt-8 lg:mt-0"
            >
              <div className="relative w-full max-w-2xl">
                {/* Scattered Glows behind product */}
                <SmallGlow top="20%" left="20%" size={250} delay={0} opacity={0.3} />
                <SmallGlow top="60%" left="10%" size={200} delay={1} opacity={0.2} />
                <SmallGlow top="30%" left="70%" size={220} delay={2} opacity={0.25} />
                <SmallGlow top="70%" left="60%" size={280} delay={3} opacity={0.2} />
                
                {/* Decorative Rings for \"Wow\" effect */}
                <div className="absolute inset-0 border border-primary/5 rounded-full animate-[spin_40s_linear_infinite]"></div>
                <div className="absolute inset-10 border border-primary/10 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>
                
                <img 
                  src="https://ik.imagekit.io/39wvgoqre/about%201.png" 
                  alt="eSpring Water Purifier" 
                  className="relative z-10 w-full max-w-[250px] md:max-w-[300px] lg:max-w-none drop-shadow-[0_60px_60px_rgba(0,0,0,0.4)] animate-float scale-100 lg:scale-110 mx-auto"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Slide 2: Banner Image */}
        <motion.div
          initial={false}
          animate={{ 
            opacity: currentSlide === 1 ? 1 : 0,
            pointerEvents: currentSlide === 1 ? "auto" : "none",
            zIndex: currentSlide === 1 ? 20 : 10
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="col-start-1 row-start-1 relative w-full h-full flex items-center justify-center"
        >
          <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center p-4 md:p-12 mt-10 md:mt-0">
            <motion.img 
              src="https://images.contentstack.io/v3/assets/bltf1dd6317cb2088d3/blt2004b00e7d2970ee/6915438cd0e4ce3dbc14c2eb/new_espring_20251113_0933.png" 
              alt="eSpring Banner" 
              className="w-full h-auto max-w-6xl object-contain"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            
            {/* CTA Button for Banner Slide */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={currentSlide === 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute bottom-[10%] md:bottom-[15%] left-1/2 -translate-x-1/2 z-20"
            >
              <button 
                onClick={onOpenContact}
                className="bg-primary text-white px-8 md:px-12 py-4 md:py-5 text-xs md:text-sm font-black tracking-[0.4em] hover:bg-primary/90 transition-all rounded-full shadow-2xl hover:shadow-primary/40 uppercase backdrop-blur-sm"
                aria-label="Khám phá ngay sản phẩm eSpring"
              >
                KHÁM PHÁ NGAY
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Slider Navigation Dots */}
        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-50 flex flex-col space-y-4">
          {[0, 1].map((index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 md:w-3 transition-all duration-500 rounded-full ${currentSlide === index ? "bg-primary h-10 md:h-12" : "bg-primary/20 h-2 md:h-3"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
