"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "R3CTR transformed our business. Their solutions are years ahead of the competition.",
    name: "Alex Johnson",
    title: "CEO, Innovate Inc.",
    avatar: "AJ",
  },
  {
    quote: "The speed and reliability of their platform are simply unmatched. Highly recommended.",
    name: "Samantha Lee",
    title: "CTO, TechCorp",
    avatar: "SL",
  },
  {
    quote: "A truly visionary team with an incredible product. They delivered beyond our expectations.",
    name: "Michael Chen",
    title: "Founder, Future Ventures",
    avatar: "MC",
  },
    {
    quote: "Privacy was our main concern, and R3CTR's security is top-notch. We feel completely safe.",
    name: "Emily Rodriguez",
    title: "Head of Security, DataGuard",
    avatar: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground mt-4">Real feedback from real partners.</p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card className="h-full glassmorphism glow-border">
                    <CardContent className="flex flex-col justify-between h-full p-6">
                      <p className="text-lg italic mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
