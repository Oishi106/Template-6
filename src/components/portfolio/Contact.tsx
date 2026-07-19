import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // EmailJS-ready stub — plug service/template IDs when available.
    // await emailjs.send("SERVICE", "TEMPLATE", form, "PUBLIC_KEY");
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 3500);
  };

  return (
    <section id="contact" className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-5">
          <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">06 — Contact</div>
          <h2 className="mt-4 font-display text-6xl font-semibold leading-[0.9] tracking-tight sm:text-8xl">
            Let's <br />
            <span className="text-gradient">build</span> <br />
            something.
          </h2>
          <p className="mt-8 max-w-md text-[#AAB4D3]">
            I take on a small handful of projects each quarter. Send me the
            problem — I'll reply within 24 hours.
          </p>
          <div className="mt-10 space-y-4">
            <a href="mailto:hello@alexhart.dev" className="glass inline-flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-white" data-magnetic>
              <Mail className="h-4 w-4 text-[#A855F7]" />
              hello@alexhart.dev
            </a>
            <div className="glass inline-flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-white/80">
              <MapPin className="h-4 w-4 text-[#06B6D4]" />
              Lisbon · Working globally
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass relative col-span-12 overflow-hidden rounded-[32px] p-8 lg:col-span-7 lg:p-12"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#6366F1]/40 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#A855F7]/40 blur-3xl" />

          <div className="relative space-y-6">
            <FloatingField label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <FloatingField label="Email address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <FloatingField label="Tell me about the project" value={form.message} onChange={(v) => setForm({ ...form, message: v })} textarea />

            <button
              type="submit"
              disabled={status !== "idle"}
              data-magnetic
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(168,85,247,0.6)] disabled:opacity-90"
            >
              {status === "idle" && <>Send message <Send className="h-4 w-4" /></>}
              {status === "sending" && <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Sending...
              </>}
              {status === "sent" && <>Sent <Check className="h-4 w-4" /></>}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function FloatingField({
  label, value, onChange, type = "text", textarea = false,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  const shared = `peer w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-2 text-white outline-none transition-colors focus:border-[#A855F7]/50 focus:bg-white/[0.06]`;

  return (
    <label className="relative block">
      <span className={`pointer-events-none absolute left-4 z-10 origin-left transform text-[#AAB4D3] transition-all duration-200 ${active ? "top-2 text-[10px] uppercase tracking-widest text-[#A855F7]" : "top-4 text-sm"}`}>
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={5}
          value={value}
          required
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => onChange(e.target.value)}
          className={shared}
        />
      ) : (
        <input
          type={type}
          value={value}
          required
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => onChange(e.target.value)}
          className={shared}
        />
      )}
    </label>
  );
}
