"use client";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Overview from "@/components/landing/Overview";
import Background from "@/components/landing/Background";
import Footer from "@/components/landing/Footer";
import Founders from "@/components/landing/Founders";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground overflow-x-clip">
      <Background />
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1">
          <Hero />
          <Overview />
          <Founders />
        </main>
        <Footer />
      </div>
    </div>
  );
}
