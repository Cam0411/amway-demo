import { motion } from "motion/react";
import { Info } from "lucide-react";
import { SmallGlow } from "./VisualElements";

export const FAQSection = () => {
  const faqs = [
    { q: "Bao lâu thì cần thay bộ lọc eSpring™?", a: "Bộ lọc eSpring™ được thiết kế để xử lý 5.000 lít nước hoặc sử dụng trong 1 năm, tùy điều kiện nào đến trước." },
    { q: "Máy có lọc được nước mặn hay nước lợ không?", a: "eSpring™ được thiết kế để xử lý nước máy sinh hoạt. Nó không được thiết kế để lọc nước mặn hoặc nước lợ." },
    { q: "Tại sao eSpring™ không sử dụng công nghệ RO?", a: "eSpring™ sử dụng công nghệ Carbon E3 và UV-C LED để loại bỏ tạp chất gây hại nhưng vẫn giữ lại các khoáng chất có lợi như Canxi, Magie, điều mà công nghệ RO thường loại bỏ." },
    { q: "Đèn UV-C LED có cần thay thế định kỳ không?", a: "Đèn UV-C LED được tích hợp sẵn trong bộ lọc và sẽ được thay thế cùng lúc khi bạn thay bộ lọc mới, đảm bảo hiệu suất diệt khuẩn luôn tối ưu." }
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Scattered Glows for FAQ */}
      <SmallGlow top="10%" left="5%" size={300} delay={0} opacity={0.08} />
      <SmallGlow top="70%" left="10%" size={250} delay={2} opacity={0.05} />
      <SmallGlow top="20%" left="85%" size={350} delay={1} opacity={0.08} />
      <SmallGlow top="80%" left="75%" size={300} delay={3} opacity={0.06} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-primary mb-6 tracking-tighter leading-[0.85]"
          >
            Câu hỏi <br /> <span className="text-gradient">Thường gặp</span>
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <dl className="contents">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] bg-gray-50/50 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary/10 group"
              >
                <dt className="text-base md:text-xl font-black text-primary mb-4 flex items-start group-hover:text-primary transition-colors leading-tight">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center mr-3 md:mr-6 shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <Info className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                  </div>
                  {faq.q}
                </dt>
                <dd className="text-sm md:text-lg text-primary/60 font-medium leading-relaxed pl-11 md:pl-16">{faq.a}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
