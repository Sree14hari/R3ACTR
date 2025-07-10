import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Technologies from "@/components/landing/Technologies";
import Promo from "@/components/landing/Promo";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Technologies />
        <Promo />
      </main>
    </div>
  );
}
