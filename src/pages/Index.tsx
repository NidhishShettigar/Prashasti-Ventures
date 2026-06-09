import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import HeroScene from "@/components/HeroScene";
import ScrollToTop from "@/components/ScrollToTop";
import {
  Flame, Leaf, ArrowRight, MapPin, Phone, Mail, Eye, Target,
} from "lucide-react";
import aboutHeroImg from "@/assets/about-hero.jpg";
import legacyImg from "@/assets/legacy-leadership.jpg";
import coalImg from "@/assets/coal.jpg";
import agroDisplayImg from "@/assets/agro-export-display.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const contactInfo = [
  { icon: MapPin, label: "Address", value: "Kulur, Mangalore, Karnataka, India" },
  { icon: Phone, label: "Phone", value: "+91 98446 29696" },
  { icon: Mail, label: "Email", value: "prashastiventures@gmail.com" },
];

const Index = () => {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [sending, setSending] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    try {
      setSending(true);
      await emailjs.sendForm(
        "service_wowbq7w",
        "template_7zevdkv",
        formRef.current,
        { publicKey: "PEfm3K2r4vUB5mvNo" }
      );
      toast.success("Message sent successfully. We'll be in touch soon.");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Failed to send. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Layout>
      <ScrollToTop />
      <div>
        {/* ─── HERO ─── */}
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
          <HeroScene />
          <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-foreground"
            >
              Prashasti
              <br />
              <span className="text-gradient-green">Ventures</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 text-lg md:text-2xl text-muted-foreground tracking-wide"
            >
              Partner in Global Trade
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-4 justify-center"
            >
              <a href="#energy-section" className="btn-hover btn-hover-white px-7 py-3.5 rounded-xl border border-foreground/20 text-foreground font-semibold text-sm hover-border-white">
                Energy Division
              </a>
              <a href="#agro-section" className="btn-hover btn-hover-green px-7 py-3.5 rounded-xl border border-accent/30 text-accent font-semibold text-sm hover-border-green">
                Agro Division
              </a>
            </motion.div>
          </div>
        </section>

        {/* ─── WHO WE ARE (ABOUT) ─── */}
        <section id="about-section" className="py-24 lg:py-32 bg-background">
          <div className="container max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <motion.div {...fadeUp}>
                <p className="text-accent text-sm font-medium uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1 h-6 bg-accent rounded-full inline-block" />
                  Who We Are
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  From Legacy<br />to Leadership
                </h2>

                {/* Legacy image */}
                <div className="rounded-2xl overflow-hidden mb-6 hover-border-white">
                  <img src={legacyImg} alt="Prashasti Ventures - Legacy to Leadership" className="w-full h-[220px] object-cover" loading="lazy" />
                </div>

                <p className="text-muted-foreground leading-relaxed text-justify">
                  Based in Mangalore, Karnataka, Prashasti Ventures is a dynamic trading company operating across two key sectors — Energy and Agriculture. With years of experience in Sourcing, Trading and Logistics, we have established a reliable supply network spanning South India and International markets.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed text-justify">
                  Our Energy & Coal Division supplies premium imported and domestic Coal, Charcoal, and Bio-Briquettes to power plants, factories, and industrial units. Our Agro Export Division purchases fresh Fruits and Vegetables directly from farmers across India and exports them to global buyers with strict quality assurance.
                </p>
              </motion.div>

              <motion.div {...fadeUp} className="space-y-6">
                <div className="p-7 rounded-2xl bg-card hover-border-white">
                  <div className="inline-flex p-2.5 rounded-xl bg-foreground/5 text-foreground mb-3">
                    <Target size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-justify">
                    To deliver consistent, efficient, and eco-friendly fuel solutions through strong sourcing networks, transparent business practices, and timely execution. In agriculture, we aim to connect Indian farms with global markets through quality-driven export practices.
                  </p>
                  <ul className="space-y-3">
                    <li className="text-sm text-muted-foreground text-justify"><span className="text-foreground font-semibold">Reliable Supply:</span> Ensuring a steady and consistent supply of coal and fresh produce to meet the needs of power plants, steel mills, and international buyers.</li>
                    <li className="text-sm text-muted-foreground text-justify"><span className="text-foreground font-semibold">Competitive Pricing:</span> Offering competitive pricing while maintaining quality and reliability across both Energy and Agro divisions.</li>
                    <li className="text-sm text-muted-foreground text-justify"><span className="text-foreground font-semibold">Operative Effectiveness:</span> With a strong focus on procurement, logistics, handling and distribution, we are committed to supporting industrial and agricultural growth.</li>
                  </ul>
                </div>

                <div className="p-7 rounded-2xl bg-card hover-border-green">
                  <div className="inline-flex p-2.5 rounded-xl bg-accent/10 text-accent mb-3">
                    <Eye size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">Our Vision</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-justify">
                    To become a trusted and sustainable energy trading partner, recognized for quality, reliability, and a customer-centric approach. We aspire to set benchmarks in both energy solutions and agricultural exports through innovation and ethical practices.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="text-center">
              <button
                onClick={() => navigate("/about")}
                className="btn-hover btn-hover-green inline-flex items-center gap-2 px-6 py-3 rounded-xl text-accent font-medium text-sm border border-accent/20 group hover-border-green"
              >
                Explore More About Us
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* ─── ENERGY & COAL SECTION ─── */}
        <section id="energy-section" className="relative py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeUp} className="lg:-ml-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-foreground/70 text-xs font-medium uppercase tracking-widest mb-6 hover-border-white">
                  <Flame size={14} />
                  Energy Division
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Powering
                  <br />
                  <span className="text-muted-foreground">Industries</span>
                </h2>
                <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-lg text-justify">
                  We supply quality Coal, Charcoal, and Bio-Briquettes for industrial and commercial use. Our products are sourced from trusted suppliers in Indonesia, South Africa and India.
                </p>
                <button
                  onClick={() => navigate("/energy")}
                  className="btn-hover btn-hover-white mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-foreground/20 text-foreground font-semibold text-sm group hover-border-white"
                >
                  Explore More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              <motion.div {...fadeUp}>
                <div className="rounded-2xl overflow-hidden hover-border-white">
                  <img src={coalImg} alt="Premium Coal" className="w-full h-[400px] object-cover" loading="lazy" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── AGRO EXPORT SECTION ─── */}
        <section id="agro-section" className="relative py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeUp}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-accent text-xs font-medium uppercase tracking-widest mb-6 hover-border-green">
                  <Leaf size={14} />
                  Agro Export Division
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-gradient-green">Fresh</span>
                  <br />
                  <span className="text-foreground">From Farm</span>
                </h2>
                <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-lg text-justify">
                  We buy fresh Fruits and Vegetables from trusted farmers across India and supply them to global markets. From sourcing to delivery, we maintain high quality standards to ensure freshness and reliability.
                </p>
                <button
                  onClick={() => navigate("/agro")}
                  className="btn-hover btn-hover-green mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-accent/30 text-accent font-semibold text-sm group hover-border-green"
                >
                  Explore More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="rounded-2xl overflow-hidden hover-border-green">
                  <img src={agroDisplayImg} alt="Fresh Fruits & Vegetables" className="w-full h-[400px] object-cover" loading="lazy" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── CONTACT SECTION ─── */}
        <section id="contact-section" className="py-24 lg:py-32 bg-background">
          <div className="container max-w-4xl">
            <motion.div {...fadeUp}>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                Get in <span className="text-gradient-green">Touch</span>
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                We'd love to hear from you. Reach out for inquiries, partnerships, or quotations.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-10 mt-14">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-5 md:pt-4"
              >
                {contactInfo.map((c) => (
                  <div key={c.label} className="flex items-start gap-4 p-5 rounded-xl bg-card hover-border-green">
                    <div className="inline-flex p-2.5 rounded-lg bg-accent/10 text-accent">
                      <c.icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{c.label}</p>
                      <p className="text-foreground font-medium">{c.value}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.form
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
                onSubmit={handleContactSubmit}
                ref={formRef}
              >
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Name</label>
                  <input name="name" type="text" required className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Email</label>
                  <input name="email" type="email" required className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50" placeholder="Your email" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Message</label>
                  <textarea name="message" rows={5} required className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none" placeholder="How can we help?" />
                </div>
                <button type="submit" disabled={sending} className="btn-hover btn-hover-green w-full px-6 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </motion.form>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
