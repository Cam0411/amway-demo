import { motion } from "motion/react";
import { Smartphone, CheckCircle2 } from "lucide-react";
import { FloatingDroplet, SmallGlow } from "./VisualElements";

export const AppSection = () => {
  return (
    <section id="ket-noi" className="py-20 md:py-32 bg-gray-50 overflow-hidden relative">
      {/* Scattered Glows */}
      <SmallGlow top="10%" left="5%" size={350} delay={0} opacity={0.15} />
      <SmallGlow top="70%" left="15%" size={280} delay={2} opacity={0.1} />
      <SmallGlow top="20%" left="85%" size={420} delay={1} opacity={0.15} />
      <SmallGlow top="80%" left="75%" size={320} delay={3} opacity={0.1} />

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <FloatingDroplet size={120} top="10%" left="5%" delay={0} />
        <FloatingDroplet size={80} top="70%" left="15%" delay={2} />
        <FloatingDroplet size={100} top="20%" left="85%" delay={1} />
      </div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1 relative"
        >
          {/* Scattered Glows behind app */}
          <SmallGlow top="20%" left="20%" size={250} delay={0} opacity={0.2} />
          <SmallGlow top="60%" left="10%" size={200} delay={1} opacity={0.15} />
          <SmallGlow top="30%" left="70%" size={220} delay={2} opacity={0.18} />
          <SmallGlow top="70%" left="60%" size={280} delay={3} opacity={0.15} />

          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] opacity-30"></div>
          
          {/* Phone Mockup Container */}
          <div className="relative mx-auto w-[240px] md:w-[320px] h-[500px] md:h-[650px] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>
            <motion.img 
              animate={{ y: [0, -100, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              src="https://images.contentstack.io/v3/assets/bltf1dd6317cb2088d3/blt907797701460986b/66180366627685650537759b/Healthy_Home_App_Screen.png" 
              alt="Amway Healthy Home App" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -right-4 top-1/4 glass p-4 rounded-2xl shadow-xl z-20"
          >
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">Water Quality: Excellent</span>
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2 space-y-8 md:space-y-12"
        >
          <div>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10">
              <Smartphone className="w-8 h-8 md:w-10 md:h-10 text-primary" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-primary mb-6 md:mb-8 tracking-tighter leading-[0.85]">
              Kết nối <br /> <span className="text-gradient">Thông minh</span>
            </h2>
            <p className="text-lg md:text-xl text-primary/60 font-medium leading-relaxed max-w-md">
              Làm chủ nguồn nước ngay trên lòng bàn tay với ứng dụng Amway™ Healthy Home mới.
            </p>
          </div>

          <div className="space-y-6 md:space-y-10">
            {[
              { title: "Giám sát mọi lúc, mọi nơi", desc: "Theo dõi tuổi thọ bộ lọc và chất lượng nước từ bất cứ đâu trên thế giới." },
              { title: "Đặt hàng bộ lọc trực tiếp", desc: "Tiện lợi đặt mua bộ lọc thay thế ngay khi nhận được thông báo hệ thống." },
              { title: "Thư viện tài nguyên mới", desc: "Truy cập kho thông tin, hướng dẫn sử dụng và hỗ trợ kỹ thuật 24/7." }
            ].map((item, i) => (
              <motion.div 
                key={item.title} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex space-x-6 md:space-x-8 group"
              >
                <div className="mt-1 w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all transform group-hover:scale-110 shrink-0">
                  <CheckCircle2 className="text-primary w-4 h-4 md:w-5 md:h-5 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black text-primary mb-2 md:mb-3 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-base md:text-xl text-primary/60 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 md:mt-16 flex flex-wrap gap-4 md:gap-6">
            <button className="bg-black text-white px-6 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] flex items-center space-x-4 hover:scale-105 transition-all shadow-2xl group">
              <div className="text-left">
                <span className="block text-[9px] md:text-[11px] uppercase font-black opacity-50 tracking-widest">Download on the</span>
                <span className="text-lg md:text-xl font-black tracking-tight">App Store</span>
              </div>
            </button>
            <button className="bg-black text-white px-6 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] flex items-center space-x-4 hover:scale-105 transition-all shadow-2xl group">
              <div className="text-left">
                <span className="block text-[9px] md:text-[11px] uppercase font-black opacity-50 tracking-widest">Get it on</span>
                <span className="text-lg md:text-xl font-black tracking-tight">Google Play</span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
