import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Flame, Leaf } from "lucide-react";

const cards = [
  {
    title: "Energy & Coal Division",
    description: "Premium coal supply, charcoal, and bio-briquettes for industrial and commercial needs.",
    icon: Flame,
    to: "/energy",
    theme: "gold" as const,
  },
  {
    title: "Agro Export Division",
    description: "Export-quality fresh fruits and vegetables delivered globally with precision.",
    icon: Leaf,
    to: "/agro",
    theme: "green" as const,
  },
];

const BusinessCards = () => (
  <section className="py-24 relative">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Choose Our Business
        </h2>
        <p className="mt-3 text-muted-foreground">Two powerful divisions, one trusted name.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {cards.map((card, i) => (
          <motion.div
            key={card.to}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <Link to={card.to}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative overflow-hidden rounded-2xl border border-border p-8 h-full transition-shadow duration-500 ${
                  card.theme === "gold" ? "hover:glow-gold" : "hover:glow-green"
                } bg-card`}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${
                    card.theme === "gold"
                      ? "bg-gradient-to-br from-gold to-gold-dark"
                      : "bg-gradient-to-br from-green to-green-dark"
                  }`}
                />

                <div className="relative z-10">
                  <div
                    className={`inline-flex p-3 rounded-xl mb-5 ${
                      card.theme === "gold"
                        ? "bg-gold/10 text-gold"
                        : "bg-green/10 text-green"
                    }`}
                  >
                    <card.icon size={28} />
                  </div>
                  <h3
                    className={`font-display text-xl font-bold mb-3 ${
                      card.theme === "gold" ? "text-gradient-gold" : "text-gradient-green"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {card.description}
                  </p>
                  <div
                    className={`mt-5 text-sm font-medium ${
                      card.theme === "gold" ? "text-gold" : "text-green"
                    }`}
                  >
                    Explore →
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BusinessCards;
