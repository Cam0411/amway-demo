import { motion } from "motion/react";
import { Award } from "lucide-react";
import { SmallGlow } from "./VisualElements";

export const CostSection = () => {
  return (
    <section id="chi-phi" className="py-20 md:py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[2.5rem] md:rounded-[5rem] overflow-hidden relative shadow-[0_50px_100px_-20px_rgba(0,26,57,0.1)] border border-primary/5">
          {/* Vector Elements */}
            <img 
              src="https://ik.imagekit.io/39wvgoqre/Vector%201.png" 
              alt="Vector Element" 
              className="absolute top-0 left-0 w-full h-full object-cover opacity-5 md:opacity-10 pointer-events-none"
            />
          
          <div className="flex flex-col lg:flex-row relative z-10">
            <div className="lg:w-1/2 p-8 md:p-16 lg:p-24 text-primary relative overflow-hidden">
              <SmallGlow top="-10%" left="-10%" size={300} delay={0} opacity={0.1} />
              <SmallGlow top="70%" left="10%" size={250} delay={2} opacity={0.1} />
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-black mb-8 md:mb-12 leading-[0.85] tracking-tighter"
              >
                Đầu tư <br /> <span className="text-gradient">Cho tương lai</span>
              </motion.h2>
              
              <div className="space-y-8 md:space-y-12">
                <div className="flex items-center space-x-6 md:space-x-8">
                  <div className="text-5xl md:text-7xl font-black text-gradient tracking-tighter">2.8k</div>
                  <div className="text-lg md:text-xl">
                    <span className="block font-black uppercase tracking-[0.2em] text-gradient mb-1">VND / NGƯỜI / NGÀY</span>
                    <span className="text-primary/60 font-medium">Dựa trên gia đình 6 người sử dụng</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-primary/5 relative overflow-hidden">
                  <div className="flex justify-between items-end mb-4 md:mb-6">
                    <span className="text-xs md:text-sm font-black uppercase tracking-[0.2em] text-primary/40">eSpring™ (10 năm)</span>
                    <span className="text-2xl md:text-3xl font-black text-gradient">17.219đ/ngày</span>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-[10px] md:text-xs font-bold text-primary/40">
                      <span>Máy + 9 Bộ lọc + Điện</span>
                      <span>~62.85 triệu đồng</span>
                    </div>
                  </div>
                  <div className="w-full bg-primary/5 h-3 md:h-4 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "15%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="bg-primary h-full shadow-[0_0_25px_rgba(2,47,96,0.2)]"
                    ></motion.div>
                  </div>
                  <div className="flex justify-between items-end mt-8 md:mt-12 mb-4 md:mb-6">
                    <span className="text-xs md:text-sm font-black uppercase tracking-[0.2em] text-red-500/60">Nước đóng chai</span>
                    <span className="text-2xl md:text-3xl font-black text-red-500/60">~52.000đ/ngày</span>
                  </div>
                  <div className="w-full bg-red-500/5 h-3 md:h-4 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="bg-red-400 h-full shadow-[0_0_25px_rgba(239,68,68,0.2)]"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden border-t lg:border-t-0 lg:border-l border-primary/5">
              {/* Scattered Glows for Certs */}
              <SmallGlow top="10%" left="10%" size={300} delay={0} opacity={0.1} />
              <SmallGlow top="60%" left="60%" size={250} delay={2} opacity={0.08} />
              <SmallGlow top="20%" left="70%" size={350} delay={1} opacity={0.1} />
              
              <div className="text-center text-primary relative z-10">
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Award className="w-24 md:w-40 h-24 md:h-40 mx-auto text-primary mb-6 md:mb-10 drop-shadow-[0_0_30px_rgba(2,47,96,0.1)]" />
                </motion.div>
                <h3 className="text-3xl md:text-5xl font-black mb-6 md:mb-10 tracking-tighter">Chứng nhận toàn cầu</h3>
                <div className="flex justify-center gap-4 md:gap-8 mb-10 md:mb-16">
                  {["NSF", "WQA"].map((cert) => (
                    <div key={cert} className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-primary/5 min-w-[100px] md:min-w-[140px] group hover:bg-primary hover:text-white transition-all shadow-sm">
                      <span className="block font-black text-2xl md:text-4xl mb-1 md:mb-2 group-hover:scale-110 transition-transform">{cert}</span>
                      <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] opacity-40">Certified</span>
                    </div>
                  ))}
                </div>
                <p className="text-primary/50 text-base md:text-lg font-medium max-w-xs mx-auto leading-relaxed">
                  Được kiểm chứng bởi các tổ chức uy tín nhất thế giới về an toàn nguồn nước.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
