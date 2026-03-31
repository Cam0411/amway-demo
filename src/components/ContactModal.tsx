import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Phone, User, Mail, MessageSquare, Loader2 } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone_number: "",
    email: "",
    note: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          onClose();
          setStatus("idle");
          setFormData({ name: "", phone_number: "", email: "", note: "" });
        }, 2000);
      } else {
        const data = await response.json();
        throw new Error(data.error || "Có lỗi xảy ra khi gửi thông tin.");
      }
    } catch (error: any) {
      console.error("Submit Error:", error);
      setStatus("error");
      setErrorMessage(error.message || "Không thể kết nối đến máy chủ.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-primary/10"
          >
            <div className="p-8 md:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-black text-primary tracking-tighter leading-none mb-2">
                    Tư vấn <span className="text-gradient">ngay</span>
                  </h2>
                  <p className="text-primary/60 font-medium">Để lại thông tin, chúng tôi sẽ liên hệ sớm nhất.</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-primary/5 rounded-full transition-colors text-primary/40 hover:text-primary"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-primary mb-2">Gửi thành công!</h3>
                  <p className="text-primary/60 font-medium">Cảm ơn bạn đã quan tâm đến eSpring™.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors">
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        required
                        type="text"
                        placeholder="Họ và tên"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-primary placeholder:text-primary/30"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input
                        required
                        type="tel"
                        placeholder="Số điện thoại"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-primary placeholder:text-primary/30"
                        value={formData.phone_number}
                        onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors">
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        type="email"
                        placeholder="Email (không bắt buộc)"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-primary placeholder:text-primary/30"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-6 text-primary/30 group-focus-within:text-primary transition-colors">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <textarea
                        placeholder="Ghi chú thêm"
                        rows={3}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-primary placeholder:text-primary/30 resize-none"
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      />
                    </div>
                  </div>

                  {status === "error" && (
                    <p className="text-red-500 text-sm font-bold text-center">{errorMessage}</p>
                  )}

                  <button
                    disabled={status === "loading"}
                    type="submit"
                    className="w-full bg-primary text-white py-5 rounded-2xl font-black tracking-[0.3em] uppercase shadow-xl hover:shadow-primary/40 transition-all flex items-center justify-center space-x-3 disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <span>GỬI YÊU CẦU</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
