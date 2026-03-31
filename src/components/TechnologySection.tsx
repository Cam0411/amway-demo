
import { motion } from "motion/react";
import { Zap, Filter, CheckCircle2 } from "lucide-react";
import { SmallGlow } from "./VisualElements";
import React from "react";

const TechCard = React.memo(({ icon: Icon, title, desc, highlights }: any) => (
  <motion.div 
    whileHover={{ y: -15 }}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl hover:shadow-primary/20 transition-all duration-500"
  >
    <div className="w-14 h-14 md:w-20 md:h-20 bg-primary/10 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
      <Icon className="text-primary w-7 h-7 md:w-10 md:h-10" />
    </div>
    <h3 className="text-xl md:text-3xl font-black text-primary mb-4 md:mb-6">{title}</h3>
    <p className="text-sm md:text-lg text-primary/60 mb-6 md:mb-8 leading-relaxed font-medium">{desc}</p>
    <div className="space-y-2 md:space-y-4">
      {highlights.map((h: string) => (
        <div key={h} className="flex items-center space-x-3 text-xs md:text-sm font-bold text-primary/80">
          <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="text-primary w-2.5 h-2.5 md:w-3 md:h-3" />
          </div>
          <span>{h}</span>
        </div>
      ))}
    </div>
  </motion.div>
));

export const TechnologySection = () => {
  return (
    <section id="cong-nghe" className="py-20 md:py-32 bg-mesh relative overflow-hidden">
      {/* Scattered Glows */}
      <SmallGlow top="5%" left="5%" size={350} delay={0} opacity={0.2} />
      <SmallGlow top="65%" left="15%" size={280} delay={2} opacity={0.15} />
      <SmallGlow top="15%" left="80%" size={420} delay={1} opacity={0.2} />
      <SmallGlow top="80%" left="70%" size={320} delay={3} opacity={0.18} />
      <SmallGlow top="45%" left="45%" size={500} delay={4} opacity={0.1} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-primary mb-6 tracking-tighter leading-[0.85]"
          >
            Công nghệ <br /> <span className="text-gradient">Đột phá</span>
          </motion.h2>
          <p className="text-primary/60 text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed">
            Gần 40 năm dẫn đầu về khoa học và đổi mới hệ thống xử lý nước toàn cầu.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <TechCard 
            icon={Zap}
            title="Đèn LED UV-C"
            desc="Hiệu suất vượt trội, phá hủy DNA và RNA của vi sinh vật mà không sử dụng hóa chất độc hại."
            highlights={[
              "Tiêu diệt 99.9999% vi khuẩn",
              "Tiêu diệt 99.99% vi-rút",
              "Tiêu diệt 99.9% nang ký sinh trùng",
              "Tiết kiệm 25% năng lượng",
              "Bật ngay, công suất tối đa"
            ]}
          />
          <TechCard 
            icon={Filter}
            title="Bộ lọc Carbon E3"
            desc="Ba lớp lọc cao cấp mạnh mẽ từ vỏ dừa, loại bỏ hơn 170 chất gây ô nhiễm."
            highlights={[
              "Lớp 1: Thu giữ trầm tích, bụi bẩn",
              "Lớp 2: Giảm vi nhựa, amiăng",
              "Lớp 3: Khối Carbon hoạt tính ép",
              "Xử lý tới 5.000L nước/năm",
              "Lỗ chân lông siêu nhỏ < 1 nm"
            ]}
          />
        </div>

        <div className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          {[
            { label: "Bằng sáng chế", value: "300+" },
            { label: "Năm kinh nghiệm", value: "40" },
            { label: "Chất ô nhiễm loại bỏ", value: "170+" },
            { label: "Bảo hành", value: "5 Năm" }
          ].map((stat, i) => (
            <motion.div 
              key={stat.label} 
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-4xl md:text-6xl font-black text-gradient mb-2 md:mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
              <div className="text-[10px] md:text-xs font-black text-primary/40 uppercase tracking-[0.2em] md:tracking-[0.4em]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
