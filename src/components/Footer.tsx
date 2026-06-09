import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-background py-12">
    <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="font-display text-lg font-bold text-foreground mb-3">
          Prashasti Ventures
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Reliable Energy Solutions & Global Agro Exports. Delivering quality since inception.
        </p>
      </div>
      <div>
        <h4 className="font-display text-sm font-semibold text-foreground mb-3">Divisions</h4>
        <div className="flex flex-col gap-2">
          {["Energy & Coal", "Agro Exports"].map((l) => (
            <span key={l} className="text-sm text-muted-foreground">{l}</span>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-display text-sm font-semibold text-foreground mb-3">Contact</h4>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><MapPin size={14} /> Kulur, Mangalore, Karnataka</span>
          <span className="flex items-center gap-2"><Phone size={14} /> +91 98446 29696</span>
          <span className="flex items-center gap-2"><Mail size={14} /> prashastiventures@gmail.com</span>
        </div>
      </div>
    </div>
    <div className="container mt-8 pt-6 border-t border-border">
      <p className="text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()} Prashasti Ventures. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
