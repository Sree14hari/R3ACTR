import { PercentCircle } from 'lucide-react';

export default function Promo() {
  return (
    <section className="bg-primary text-primary-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center gap-4 md:gap-8 text-lg md:text-2xl font-bold">
          <span>REGISTER NOW</span>
          <PercentCircle className="w-8 h-8" />
          <span>GET UP TO 20% DISCOUNT IF YOU REGISTER NOW</span>
          <PercentCircle className="w-8 h-8" />
          <span>GET STARTED</span>
        </div>
      </div>
    </section>
  );
}
