import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ProductDetail {
  title: string;
  description: string;
  image: string;
  features: string[];
}

interface ProductDetailModalProps {
  product: ProductDetail | null;
  onClose: () => void;
}

const ProductDetailModal = ({ product, onClose }: ProductDetailModalProps) => (
  <AnimatePresence>
    {product && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Blurred backdrop */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-2xl rounded-2xl border border-border bg-card overflow-hidden shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/80 text-foreground hover:bg-background transition-colors"
          >
            <X size={18} />
          </button>

          <div className="relative h-64 overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
          </div>

          <div className="p-6 -mt-8 relative z-10">
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">
              {product.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              {product.description}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {product.features.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default ProductDetailModal;
