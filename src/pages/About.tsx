import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import { Shield, Users, TrendingUp, Heart, Award, Factory, Sprout, Globe, ArrowLeft } from "lucide-react";
import aboutHeroImg from "@/assets/about-hero.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "We conduct business with honesty and transparency. Trust and fairness guide every decision we make. We believe strong relationships are built through ethical practices and open communication.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "We strive to deliver the highest quality in every product and service. Continuous improvement is at the heart of our work. Our focus on quality helps us exceed customer expectations.",
  },
  {
    icon: Heart,
    title: "Reliability",
    desc: "We ensure timely delivery and dependable service. Customers can count on us to meet their expectations consistently. We are committed to maintaining high standards in every transaction.",
  },
  {
    icon: Users,
    title: "Partnership",
    desc: "We build long-term relationships based on trust and mutual growth. Our success is driven by the success of our Partners. We work closely with clients and suppliers to create lasting value.",
  },
];

const whyChooseUs = [
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    desc: "Years of experience in Coal Trading and Agro Exports. We are trusted for our Quality, Consistency, and Service. Our growing customer base reflects our commitment to excellence.",
  },
  {
    icon: Globe,
    title: "Global Network",
    desc: "A strong network of suppliers and buyers across multiple regions. We ensure smooth and efficient global trade operations. This enables us to deliver products reliably and competitively.",
  },
  {
    icon: Factory,
    title: "Industry Expertise",
    desc: "Deep knowledge of Energy and Agricultural markets. We help clients make informed and effective business decisions. Our experience allows us to understand changing market demands and opportunities.",
  },
  {
    icon: Sprout,
    title: "Sustainable Practices",
    desc: "We support responsible sourcing and environmentally conscious operations. Sustainability remains a key part of our business approach. We are committed to creating value while respecting people and the environment.",
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <ScrollToTop />

      {/* Hero with background image */}
      <section className="relative pt-32 pb-16 bg-background overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={aboutHeroImg} alt="" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background" />
        </div>
        <div className="container max-w-5xl relative z-10">
          <button
            onClick={() => navigate("/")}
            className="mb-8 p-3 rounded-full bg-transparent border border-foreground/20 backdrop-blur-sm text-foreground hover:border-foreground/60 transition-all inline-flex"
            aria-label="Back to Home"
          >
            <ArrowLeft size={18} />
          </button>

          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-accent text-sm font-medium uppercase tracking-widest mb-3">About Prashasti Ventures</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              More About Us
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-justify">
              Prashasti Ventures is a Mangalore-based trading company specializing in the Energy and Agriculture sectors. We supply quality Coal, Charcoal, and Bio-Briquettes for industries, while also exporting fresh Fruits and Vegetables sourced directly from farmers to customers around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
            Our Values
          </motion.h2>
          <p className="text-muted-foreground text-center mb-12">The principles that guide everything we do</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card text-center hover-border-green"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-accent/10 text-accent mb-4">
                  <v.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground text-justify">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 pb-24 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
            Why Choose Us
          </motion.h2>
          <p className="text-muted-foreground text-center mb-12">What sets Prashasti Ventures apart</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card text-center hover-border-white"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-foreground/5 text-foreground/80 mb-4">
                  <w.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{w.title}</h3>
                <p className="text-sm text-muted-foreground text-justify">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default About;
