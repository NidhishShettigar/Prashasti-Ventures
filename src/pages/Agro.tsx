import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import { Leaf, Globe, Shield, Award, ArrowLeft } from "lucide-react";
import fruitsImg from "@/assets/fruits.jpg";
import vegetablesImg from "@/assets/vegetables.jpg";
import packagingImg from "@/assets/packaging.jpg";
import deliveryImg from "@/assets/delivery.jpg";
import agroHeroBg from "@/assets/agro-hero-bg.jpg";

// Resilient image loader — missing files simply render nothing
const produceImgs = import.meta.glob("@/assets/produce/*.png", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const getProduce = (slug: string): string | undefined => {
  const key = Object.keys(produceImgs).find((k) => k.endsWith(`/${slug}.png`));
  return key ? produceImgs[key] : undefined;
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const productTabs = [
  { id: "fruits", title: "Fruits", icon: Leaf },
  { id: "vegetables", title: "Vegetables", icon: Globe },
];

const fruits = [
  "Mangoes","Pomegranate","Orange","Grapes","Melons","Apple","Papaya","Peach","Pear","Pineapple",
  "Plum","All-Berry","Apricot","Banana","Cherry","Chikoo","Custard-Apple","Dragon-Fruit","Guava",
  "Jamul","Kiwi","Lemon","Lychee","Avocado","Mosambi",
];

const vegetables = [
  "Onion","Chilly","Tomato","Cluster-Beans","Coriander","Corn","Cucumber","Egg-Plant","Garlic","Ginger",
  "Green-Peas","Mushroom","Okra","Potato","Pumpkin","Sweet-Potato","Beet-Root",
  "Bitter-Gourd","Bottle-Gourd","Brinjal","Brocoli","Cabbage","Capsicum","Carrots","Cauli-Flower",
];

const services = [
  { title: "Quality Assurance", desc: "We maintain high quality standards and carefully inspect every product to ensure reliable performance and consistent quality.", icon: Award, image: vegetablesImg },
  { title: "Global Distribution", desc: "We deliver quality products to customers across India and international markets through a reliable and efficient distribution network.", icon: Globe, image: fruitsImg },
  { title: "Quality Packaging", desc: "We use quality packaging methods to ensure products remain safe, secure, and in excellent condition during transportation and delivery.", icon: Shield, image: packagingImg },
  { title: "Custom Orders", desc: "We offer customized orders to meet your specific requirements, ensuring the right product, quantity, and delivery schedule.", icon: Shield, image: deliveryImg },
];

const Agro = () => {
  const navigate = useNavigate();
  const [activeProduct, setActiveProduct] = useState("fruits");

  const renderProduce = (items: string[]) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
      {items.map((name) => {
        const slug = name.toLowerCase();
        const src = getProduce(slug);
        return (
          <div key={name} className="flex flex-col items-center text-center">
            {src ? (
              <img
                src={src}
                alt={name}
                loading="lazy"
                className="w-full h-auto max-h-56 object-contain mb-3"
              />
            ) : (
              <div className="w-24 h-24 mb-3" />
            )}
            <p className="font-display text-sm md:text-base font-medium text-foreground">
              {name.replace(/-/g, " ")}
            </p>
          </div>
        );
      })}
    </div>
  );

  return (
    <Layout>
      <ScrollToTop />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={agroHeroBg} alt="" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/40 to-background" />
        </div>
        <div className="container relative z-10">
          <button
            onClick={() => navigate("/")}
            className="mb-8 p-3 rounded-full bg-transparent border border-accent/20 backdrop-blur-sm text-accent hover:border-accent/60 transition-all inline-flex"
            aria-label="Back to Home"
          >
            <ArrowLeft size={18} />
          </button>

          <motion.div {...fadeUp} className="max-w-3xl">
            <div className="inline-flex p-3 rounded-xl bg-accent/10 text-accent mb-5 hover-border-green">
              <Leaf size={28} />
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-gradient-green">
              Agro Export Division
            </h1>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl text-justify">
              We purchase premium fresh fruits and vegetables directly from farmers across India and export them to global markets. Our commitment to quality, sustainable sourcing, and timely delivery has made us a trusted partner for International buyers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</motion.h2>
          <p className="text-muted-foreground mb-10">Farm-fresh produce for the world</p>

          <div className="flex flex-wrap gap-3 mb-10">
            {productTabs.map((t) => {
              const isActive = activeProduct === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveProduct(t.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all hover-border-green ${
                    isActive ? "bg-accent/10 text-accent" : "text-muted-foreground"
                  }`}
                  style={isActive ? { borderColor: "rgba(34,197,94,0.6)", boxShadow: "0 0 16px rgba(34,197,94,0.22)" } : undefined}
                >
                  <t.icon size={16} />
                  {t.title}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="py-2"
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                {productTabs.find((t) => t.id === activeProduct)?.title}
              </h3>
              {activeProduct === "fruits" && renderProduce(fruits)}
              {activeProduct === "vegetables" && renderProduce(vegetables)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</motion.h2>
          <p className="text-muted-foreground mb-12">Excellence in every shipment</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group p-5 rounded-2xl bg-card hover-border-green"
              >
                <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="inline-flex p-2.5 rounded-lg bg-accent/10 text-accent mb-3">
                  <s.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Agro;