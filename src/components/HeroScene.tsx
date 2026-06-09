import heroMainBg from "@/assets/hero-main-bg.jpg";

const HeroScene = () => (
  <div className="absolute inset-0 z-0">
    <img
      src={heroMainBg}
      alt=""
      className="w-full h-full object-cover opacity-75"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
  </div>
);

export default HeroScene;
