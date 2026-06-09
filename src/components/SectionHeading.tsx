import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  variant?: "white" | "green" | "default";
}

const SectionHeading = ({ title, subtitle, variant = "default" }: SectionHeadingProps) => {
  const gradientClass = variant === "green" ? "text-gradient-green" : "text-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2 className={`font-display text-3xl md:text-4xl font-bold ${gradientClass}`}>{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
    </motion.div>
  );
};

export default SectionHeading;
