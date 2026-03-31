import { motion } from "motion/react";
import { CheckCircle2, Droplets, XCircle } from "lucide-react";
import { SmallGlow } from "./VisualElements";

export const StandardsSection = () => {
  const threeHave = ["Có Oxy", "Có Khoáng chất", "Có Hoạt tính"];
  const eightNo = [
    "Màu, Mùi", "Clo", "Tạp chất", "Vi khuẩn",
    "Virus", "Chất ô nhiễm hữu cơ", "Chất ô nhiễm vô cơ", "Vi nhựa"
  ];

  return (
    <section id="tieu-chuan" className="py-20 md:py-32 bg-white text-primary relative overflow-hidden">
      {/* Scattered Glows */}
      <SmallGlow top="10%" left="5%" size={400} delay={0} opacity={0.2} />
      <SmallGlow top="60%" left="10%" size={300} delay={2} opacity={0.15} />
      <SmallGlow top="20%" left="80%" size={450} delay={1} opacity={0.2} />
      <SmallGlow top="75%" left="85%" size={350} delay={3} opacity={0.18} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-[0.85]"
          >
            Tiêu chuẩn <br /> <span className="text-primary italic font-serif">"03 Có, 08 Không"</span>
          </motion.h2>
          <p className="text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed opacity-70">
            Nước uống tốt không chỉ là nước sạch, mà còn phải giữ trọn tinh túy của thiên nhiên.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-4">
          {/* 03 CÓ - Left Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/4 space-y-8 md:space-y-12"
          >
            <div className="text-center lg:text-right">
              <h3 className="text-3xl md:text-4xl font-black mb-8 md:mb-10 text-primary tracking-tight flex items-center justify-center lg:justify-end">
                03 CÓ <CheckCircle2 className="ml-4 md:ml-5 w-8 h-8 md:w-10 md:h-10 text-primary" />
              </h3>
              <div className="space-y-6 md:space-y-10">
                {threeHave.map((item) => (
                  <div key={item} className="flex items-center justify-center lg:justify-end group/item">
                    <span className="text-xl md:text-2xl font-black tracking-tighter group-hover/item:text-primary transition-colors mr-4 md:mr-6 text-primary">{item}</span>
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover/item:bg-primary transition-all transform group-hover/item:scale-110">
                      <Droplets className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover/item:text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/4 flex justify-center relative my-4 md:my-12 lg:my-0 order-first lg:order-none"
          >
            <div className="relative w-full max-w-[240px] sm:max-w-sm md:max-w-xl lg:max-w-3xl aspect-square flex items-center justify-center">
              {/* Decorative Circles */}
              <div className="absolute inset-[-5%] md:inset-[-10%] border-[1px] border-primary/10 rounded-full animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-8 border border-primary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-20 border-4 border-primary/5 rounded-full"></div>
              
              <div className="absolute inset-20 bg-primary/10 rounded-full blur-[60px] md:blur-[120px] animate-pulse"></div>
              
              <img 
                src="https://ik.imagekit.io/39wvgoqre/Group%2060.png" 
                alt="Ly nước tinh khiết" 
                className="relative z-10 w-full h-auto max-w-full object-contain drop-shadow-[0_0_80px_rgba(2,47,96,0.3)] animate-float scale-90 md:scale-95 lg:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* 08 KHÔNG - Right Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/4"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-black mb-8 md:mb-10 text-red-500 tracking-tight flex items-center justify-center lg:justify-start">
                <XCircle className="mr-4 md:mr-5 w-8 h-8 md:w-10 md:h-10" /> 08 KHÔNG
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6">
                {eightNo.map((item) => (
                  <div key={item} className="flex items-center justify-center lg:justify-start group/item">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-red-500/10 rounded-lg md:rounded-xl flex items-center justify-center mr-3 md:mr-4 group-hover/item:bg-red-500 transition-all">
                      <XCircle className="w-4 h-4 md:w-5 md:h-5 text-red-500 group-hover/item:text-white" />
                    </div>
                    <span className="text-base md:text-lg font-bold tracking-tight opacity-80 group-hover/item:opacity-100 transition-opacity text-primary">Không {item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
