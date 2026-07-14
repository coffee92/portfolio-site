"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { site, socials } from "@/lib/data";
import SocialIcon from "./SocialIcon";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No backend wired up — opens the user's mail client with the message pre-filled.
    const subject = encodeURIComponent(`Liên hệ từ ${form.name || "website"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="section-pad border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-sm text-accent tracking-widest mb-4">LIÊN HỆ</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Cùng tạo nội dung tiếp theo
          </h2>
          <p className="text-ink-muted max-w-xl mb-14">
            Có ý tưởng hợp tác, dự án template, hay đơn giản muốn nói xin chào? Nhắn cho tôi qua
            form bên dưới hoặc trực tiếp qua email / mạng xã hội.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-10">
          <Reveal className="md:col-span-2 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-xl2 border border-line bg-card p-5 hover:border-accent/50 transition-colors"
            >
              <Mail className="text-accent shrink-0" size={20} />
              <div className="min-w-0">
                <p className="text-xs text-ink-muted">Email</p>
                <p className="text-sm truncate">{site.email}</p>
              </div>
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 rounded-xl2 border border-line bg-card p-5 hover:border-accent/50 transition-colors"
            >
              <Phone className="text-accent shrink-0" size={20} />
              <div>
                <p className="text-xs text-ink-muted">Điện thoại</p>
                <p className="text-sm">{site.phone}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-xl2 border border-line bg-card p-5">
              <MapPin className="text-accent shrink-0" size={20} />
              <div>
                <p className="text-xs text-ink-muted">Địa điểm</p>
                <p className="text-sm">{site.location}</p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-ink-muted mb-3">Theo dõi trên</p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="h-10 w-10 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-accent hover:border-accent transition-colors"
                  >
                    <SocialIcon name={s.icon} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={0.1}>
            <form onSubmit={handleSubmit} className="rounded-xl2 border border-line bg-card p-7 space-y-5">
              <div>
                <label className="text-xs text-ink-muted" htmlFor="name">Họ tên</label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-lg bg-secondary border border-line px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                  placeholder="Nguyễn Văn A"
                />
              </div>
              <div>
                <label className="text-xs text-ink-muted" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-lg bg-secondary border border-line px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                  placeholder="ban@email.com"
                />
              </div>
              <div>
                <label className="text-xs text-ink-muted" htmlFor="message">Lời nhắn</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-lg bg-secondary border border-line px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent resize-none"
                  placeholder="Nội dung bạn muốn trao đổi..."
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-glow hover:bg-accent/90 transition-colors"
              >
                {status === "sent" ? (
                  <>
                    <CheckCircle2 size={16} /> Đã mở email
                  </>
                ) : (
                  <>
                    <Send size={16} /> Gửi lời nhắn
                  </>
                )}
              </motion.button>
              <p className="text-xs text-ink-faint">
                * Form sẽ mở ứng dụng email của bạn. Muốn gửi trực tiếp không cần mở email, kết nối
                thêm dịch vụ như Formspree hoặc Resend trong <code>Contact.tsx</code>.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
