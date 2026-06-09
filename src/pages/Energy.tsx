import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import { Flame, Globe, Zap, Shield, ArrowLeft, Truck, Award, Clock } from "lucide-react";
import coalImg from "@/assets/coal.jpg";
import indianCoalImg from "@/assets/indian-coal.jpg";
import coalLogisticsImg from "@/assets/coal-logistics.jpg";
import coalTestingImg from "@/assets/coal-testing.jpg";
import energyHeroBg from "@/assets/energy-hero-bg.jpg";
import procurementImg from "@/assets/procurement-sourcing.jpg";
import customSupplyImg from "@/assets/custom-supply.jpg";

const coalTypeImgs = import.meta.glob("@/assets/coal-types/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const charcoalImgs = import.meta.glob("@/assets/charcoal/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const briquettesImgs = import.meta.glob("@/assets/briquettes/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const pickImg = (map: Record<string, string>, slug: string) => {
  const key = Object.keys(map).find((k) => k.endsWith(`/${slug}.jpg`));
  return key ? map[key] : undefined;
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const productTabs = [
  { id: "imported", title: "Imported Coal", icon: Globe },
  { id: "indian", title: "Indian Coal", icon: Zap },
  { id: "charcoal", title: "Charcoal", icon: Flame },
  { id: "bio", title: "Bio-Briquettes", icon: Shield },
];

// Indonesian coal data (rows: spec, then values for 5 grades)
const indonesianRows: { spec: string; values: string[] }[] = [
  { spec: "Gross Calorific Value (arb)", values: ["3400 kcal/kg", "3800 kcal/kg", "4200 kcal/kg", "4800 kcal/kg", "5000 kcal/kg"] },
  { spec: "Gross Calorific Value (adb)", values: ["5200 kcal/kg", "5300 kcal/kg", "5200 kcal/kg", "5700 kcal/kg", "5800 kcal/kg"] },
  { spec: "Total Moisture (arb)", values: ["42%", "40%", "36%", "27%", "27%"] },
  { spec: "Inherent Moisture (adb)", values: ["14-16% approx.", "14-16% approx.", "14-16% approx.", "14-16% approx.", "14-16% approx."] },
  { spec: "Ash Content (adb)", values: ["8%", "7%", "6%", "6%", "6%"] },
  { spec: "Volatile Matter (adb)", values: ["38-42% approx.", "38-42% approx.", "38-42% approx.", "38-42% approx.", "38-42% approx."] },
  { spec: "Total Sulphur (arb)", values: ["0.80%", "0.60%", "0.50%", "0.50%", "0.50%"] },
  { spec: "Fixed Carbon (adb)", values: ["By difference", "By difference", "By difference", "By difference", "By difference"] },
  { spec: "HGI", values: ["50-55 approx.", "50-55 approx.", "50-55 approx.", "50-55 approx.", "50-55 approx."] },
  { spec: "Size (0–50mm)", values: ["90%", "90%", "90%", "90%", "90%"] },
];
const indonesianGrades = ["3400 GAR", "3800 GAR", "4200 GAR", "4800 GAR", "5000 GAR"];

const southAfricanRows: { spec: string; values: string[] }[] = [
  { spec: "Net Calorific Value (arb)", values: ["4800 kcal/kg", "5500 kcal/kg", "6000 kcal/kg"] },
  { spec: "Total Moisture (arb)", values: ["14%", "13%", "12%"] },
  { spec: "Inherent Moisture (adb)", values: ["2-4% approx.", "2-4% approx.", "2-4% approx."] },
  { spec: "Ash Content (adb)", values: ["22-24%", "18-20%", "14-16%"] },
  { spec: "Volatile Matter (adb)", values: ["20-25%", "24%", "22%"] },
  { spec: "Total Sulphur (arb)", values: ["< 1%", "< 1%", "< 1%"] },
  { spec: "Fixed Carbon (adb)", values: ["By difference", "By difference", "By difference"] },
  { spec: "Size (0–50mm)", values: ["50%", "90%", "50%"] },
];
const southAfricanGrades = ["4800 NAR - RB 3 Grade", "5500 NAR - RB 2 Grade", "6000 NAR - RB 1 Grade"];

const indianCoalTypes = [
  // { name: "Peat", slug: "peat", desc: "Contains less than 40–55% carbon, high moisture content, and low calorific value. It burns like wood, giving less heat and more smoke." },
  { name: "Lignite", slug: "lignite", desc: "Contains 40–55% carbon, high moisture content, and moderate calorific value. It undergoes spontaneous combustion and is used for electricity generation." },
  { name: "Bituminous Coal", slug: "bituminous-coal", desc: "Contains 45–86% carbon, moderate calorific value, and low moisture content. It is used for electricity generation and steel production." },
  { name: "Anthracite", slug: "anthracite", desc: "Contains 60–85% carbon, high calorific value, and low moisture content. It is the highest quality coal used for electricity generation and steel production." },
];

const charcoalTypes = [
  { name: "Lump Charcoal", slug: "lump-charcoal", desc: "Made from natural hardwood, lump charcoal burns hotter and cleaner than briquettes. It lights quickly and is widely used for grilling and cooking." },
  { name: "Charcoal Briquettes", slug: "charcoal-briquettes", desc: "Made from compressed charcoal dust and additives, providing consistent burn and longer cooking time." },
  { name: "Activated Charcoal", slug: "activated-charcoal", desc: "Processed with a highly porous structure; used in water purification, air filtration, and medical applications." },
  { name: "Coconut Shell Charcoal", slug: "coconut-shell-charcoal", desc: "Made from coconut shells; used in filtration systems and deodorizing applications." },
  { name: "Wood Charcoal", slug: "wood-charcoal", desc: "Produced from various woods and commonly used for cooking and heating." },
  { name: "Charcoal Dust", slug: "charcoal-dust", desc: "A byproduct used in briquette manufacturing and gardening applications." },
];

const briquetteTypes = [
  { name: "Sawdust Briquettes", slug: "sawdust-briquettes", desc: "Compressed sawdust briquettes — a clean, high-density fuel with consistent burn and low ash." },
  { name: "Agro-Waste Briquettes", slug: "agro-waste-briquettes", desc: "Made from agricultural residue like rice husk and straw — renewable and ideal for boilers and kilns." },
  { name: "Cashew Shell Briquettes", slug: "cashew-shell-briquettes", desc: "Produced from cashew shell biomass — high calorific value and excellent for industrial heating." },
  { name: "Peat Briquettes", slug: "peat-briquettes", desc: "Pressed peat blocks providing slow, steady heat — well suited for commercial heating applications." },
];

const services = [
  { title: "Procurement & Sourcing", desc: "We source directly from trusted mines and producers across India and International markets, ensuring quality, reliability and competitive pricing.", icon: Globe, image: procurementImg },
  { title: "Coal Screening", desc: "We separate raw coal into different sizes to meet various industrial needs. Available sizes include 0–8 mm, 8–20 mm, and 20 mm and above, ensuring better quality and performance.", icon: Shield, image: coalLogisticsImg },
  { title: "Quality Analysis", desc: "We conduct strict quality checks for calorific value, ash content, and moisture levels to ensure consistent performance and reliability.", icon: Award, image: coalTestingImg },
  { title: "Logistics & Distribution", desc: "We ensure safe and timely delivery of products through our reliable logistics and distribution network, serving customers across India and International markets.", icon: Truck, image: customSupplyImg },
];

const Energy = () => {
  const navigate = useNavigate();
  const [activeProduct, setActiveProduct] = useState("imported");
  const [coalRegion, setCoalRegion] = useState<"indonesian" | "southafrican">("indonesian");

  return (
    <Layout>
      <ScrollToTop />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={energyHeroBg} alt="" className="w-full h-full object-cover opacity-65" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/40 to-background" />
        </div>
        <div className="container relative z-10">
          <button
            onClick={() => navigate("/")}
            className="mb-8 p-3 rounded-full bg-transparent border border-foreground/20 backdrop-blur-sm text-foreground hover:border-foreground/60 transition-all inline-flex"
            aria-label="Back to Home"
          >
            <ArrowLeft size={18} />
          </button>

          <motion.div {...fadeUp} className="max-w-3xl">
            <div className="inline-flex p-3 rounded-xl bg-foreground/5 text-foreground mb-5 hover-border-white">
              <Flame size={28} />
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
              Energy Division
            </h1>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed max-w-2xl text-justify">
              We supply quality Coal, Charcoal, and Bio-Briquettes to Factories, Industries, and Power Plants. With a strong supply network and industry experience, we provide reliable products and timely delivery to customers across India and International markets.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-card/60 backdrop-blur-sm hover-border-white">
                <p className="text-2xl font-bold text-foreground">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="p-4 rounded-xl bg-card/60 backdrop-blur-sm hover-border-white">
                <p className="text-2xl font-bold text-foreground">15+</p>
                <p className="text-sm text-muted-foreground">Industries Served</p>
              </div>
              <div className="p-4 rounded-xl bg-card/60 backdrop-blur-sm hover-border-white">
                <p className="text-2xl font-bold text-foreground">5+</p>
                <p className="text-sm text-muted-foreground">Countries Sourced</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</motion.h2>
          <p className="text-muted-foreground mb-10">Reliable fuel for every industry</p>

          {/* Product Tabs */}
          <div className="flex flex-wrap gap-3 mb-10">
            {productTabs.map((t) => {
              const isActive = activeProduct === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveProduct(t.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all hover-border-white ${
                    isActive ? "bg-foreground/10 text-foreground border-foreground/40" : "text-muted-foreground"
                  }`}
                  style={isActive ? { borderColor: "rgba(255,255,255,0.5)", boxShadow: "0 0 16px rgba(255,255,255,0.15)" } : undefined}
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
              {activeProduct === "imported" && (
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-5">Imported Coal</h3>
                  <div className="flex gap-3 mb-6">
                    {(["indonesian", "southafrican"] as const).map((r) => {
                      const isActive = coalRegion === r;
                      return (
                        <button
                          key={r}
                          onClick={() => setCoalRegion(r)}
                          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover-border-white ${
                            isActive ? "bg-foreground/10 text-foreground" : "text-muted-foreground"
                          }`}
                          style={isActive ? { borderColor: "rgba(255,255,255,0.5)", boxShadow: "0 0 14px rgba(255,255,255,0.12)" } : undefined}
                        >
                          {r === "indonesian" ? "Indonesian Coal" : "South African Coal"}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={coalRegion}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-x-auto"
                    >
                      {coalRegion === "indonesian" ? (
                        <table className="w-full text-xs sm:text-sm border-collapse min-w-[640px]">
                          <thead>
                            <tr className="bg-foreground/10">
                              <th className="text-left p-3 font-display font-semibold text-foreground border border-border">Quality Specifications</th>
                              {indonesianGrades.map((g) => (
                                <th key={g} className="text-center p-3 text-foreground font-semibold border border-border whitespace-nowrap">{g}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {indonesianRows.map((r, idx) => (
                              <tr key={r.spec} className={idx % 2 === 0 ? "bg-black" : "bg-white/[0.04]"}>
                                <td className="p-3 text-foreground border border-border font-medium">{r.spec}</td>
                                {r.values.map((v, i) => (
                                  <td key={i} className="p-3 text-muted-foreground border border-border text-center whitespace-nowrap">{v}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <table className="w-full text-xs sm:text-sm border-collapse min-w-[640px]">
                          <thead>
                            <tr className="bg-foreground/10">
                              <th className="text-left p-3 font-display font-semibold text-foreground border border-border">Quality Specifications</th>
                              {southAfricanGrades.map((g) => (
                                <th key={g} className="text-center p-3 text-foreground font-semibold border border-border whitespace-nowrap">{g}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {southAfricanRows.map((r, idx) => (
                              <tr key={r.spec} className={idx % 2 === 0 ? "bg-black" : "bg-white/[0.04]"}>
                                <td className="p-3 text-foreground border border-border font-medium">{r.spec}</td>
                                {r.values.map((v, i) => (
                                  <td key={i} className="p-3 text-muted-foreground border border-border text-center whitespace-nowrap">{v}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {activeProduct === "indian" && (
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Indian Coal</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {indianCoalTypes.map((c) => {
                      const img = pickImg(coalTypeImgs, c.slug);
                      return (
                        <div key={c.name} className="p-5 rounded-2xl bg-card hover-border-white">
                          <div className="w-full h-40 rounded-xl overflow-hidden mb-4 bg-background">
                            {img && <img src={img} alt={c.name} loading="lazy" className="w-full h-full object-cover" />}
                          </div>
                          <h4 className="font-display font-semibold text-foreground mb-2">{c.name}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeProduct === "charcoal" && (
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Charcoal</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {charcoalTypes.map((c) => {
                      const img = pickImg(charcoalImgs, c.slug);
                      return (
                        <div key={c.name} className="p-5 rounded-2xl bg-card hover-border-white">
                          <div className="w-full h-40 rounded-xl overflow-hidden mb-4 bg-background">
                            {img && <img src={img} alt={c.name} loading="lazy" className="w-full h-full object-cover" />}
                          </div>
                          <h4 className="font-display font-semibold text-foreground mb-2">{c.name}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeProduct === "bio" && (
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Bio-Briquettes</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {briquetteTypes.map((c) => {
                      const img = pickImg(briquettesImgs, c.slug);
                      return (
                        <div key={c.name} className="p-5 rounded-2xl bg-card hover-border-white">
                          <div className="w-full h-40 rounded-xl overflow-hidden mb-4 bg-background">
                            {img && <img src={img} alt={c.name} loading="lazy" className="w-full h-full object-cover" />}
                          </div>
                          <h4 className="font-display font-semibold text-foreground mb-2">{c.name}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</motion.h2>
          <p className="text-muted-foreground mb-12">End-to-end energy solutions</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group p-5 rounded-2xl bg-card hover-border-white"
              >
                <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="inline-flex p-2.5 rounded-lg bg-foreground/5 text-foreground/80 mb-3">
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

export default Energy;