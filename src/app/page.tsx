"use client";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Overview from "@/components/landing/Overview";
import Background from "@/components/landing/Background";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground overflow-x-clip">
      <Background />
      <div className="relative z-10">
        <Header />
        <main className="flex-1">
          <Hero />
          <Overview />
        </main>
      </div>
    </div>
  );
}