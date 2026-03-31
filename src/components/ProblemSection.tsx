import { motion } from "motion/react";
import { XCircle } from "lucide-react";
import { SmallGlow } from "./VisualElements";

export const ProblemSection = () => {
  const contaminants = ["Chì", "Thuốc trừ sâu", "PFOA", "PFOS", "Vi nhựa", "Dược phẩm"];
  
  const waterJourney = [
    { step: "01", title: "Nguồn nước", desc: "Sông, hồ, đập hoặc nước ngầm." },
    { step: "02", title: "Nhà máy nước", desc: "Xử lý cơ bản trước khi cấp đi." },
    { step: "03", title: "Đường ống dẫn", desc: "Hệ thống ống cũ, rỉ sét lâu năm." },
    { step: "04", title: "Ống tiểu khu", desc: "Bể chứa chung cư, ống nội khu." },
    { step: "05", title: "Vòi nước gia đình", desc: "Điểm cuối cùng bạn sử dụng." }
  ];

  return (
    <section id="van-de" className="py-20 md:py-32 bg-white/50 relative overflow-hidden">
      {/* Scattered Glows */}
      <SmallGlow top="5%" left="10%" size={300} delay={0} opacity={0.1} />
      <SmallGlow top="70%" left="5%" size={250} delay={2} opacity={0.15} />
      <SmallGlow top="20%" left="85%" size={350} delay={1} opacity={0.1} />
      <SmallGlow top="80%" left="75%" size={300} delay={3} opacity={0.12} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center mb-20 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 md:space-y-12"
          >
            <div>
              <h2 className="text-4xl md:text-7xl font-black text-primary mb-6 md:mb-8 leading-[0.9] tracking-tighter">
                Nguồn nước <br />
                <span className="text-red-500 italic font-serif">thực sự sạch?</span>
              </h2>
              <p className="text-lg md:text-xl text-primary/60 max-w-md leading-relaxed font-medium">
                60% nước ngầm không đạt tiêu chuẩn. Đường ống cũ và ô nhiễm môi trường đang âm thầm đe dọa sức khỏe gia đình bạn.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {contaminants.map((item, i) => (
                <motion.div 
                  key={item} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 md:p-5 bg-red-50/30 rounded-2xl md:rounded-3xl border border-red-100 hover:bg-red-50 transition-colors group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-red-100 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
                    <XCircle className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-base md:text-lg font-black text-red-900 tracking-tight">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="relative group max-w-md mx-auto lg:max-w-none"
          >
            <div className="absolute -inset-10 bg-red-500/10 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative aspect-[4/5] flex items-center justify-center">
              <img src="https://ik.imagekit.io/39wvgoqre/Group%201%20(5)%201.png" alt="Nguồn nước thực sự sạch" className="w-full h-auto max-w-full object-contain transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" loading="lazy" />
            </div>
          </motion.div>
        </div>

        {/* Water Journey Story */}
        <div className="pt-20 border-t border-primary/5">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-primary mb-4 tracking-tighter">Hành trình 5 mắt xích</h3>
            <p className="text-primary/40 font-bold uppercase tracking-[0.3em] text-xs">Nước từ nguồn đến vòi nhà bạn</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {waterJourney.map((item, i) => (
              <motion.div 
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="text-6xl md:text-8xl font-black text-primary/5 absolute -top-10 left-0 group-hover:text-primary/10 transition-colors">{item.step}</div>
                <div className="relative z-10 pt-4">
                  <h4 className="text-xl font-black text-primary mb-2">{item.title}</h4>
                  <p className="text-sm text-primary/60 font-medium leading-relaxed">{item.desc}</p>
                </div>
                {i < waterJourney.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[1px] bg-primary/10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
