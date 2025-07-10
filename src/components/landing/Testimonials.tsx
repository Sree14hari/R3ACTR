import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
    {
        quote: "This is the best SEO tool I've ever used. It's intuitive, powerful, and has helped us double our organic traffic in just a few months.",
        name: "Sarah Johnson",
        title: "Marketing Manager, TechCorp",
        avatar: "https://placehold.co/100x100.png"
    },
    {
        quote: "The insights we get from this platform are invaluable. It's a game-changer for our content strategy and has significantly improved our search rankings.",
        name: "Mike Chen",
        title: "CEO, Innovate Ltd.",
        avatar: "https://placehold.co/100x100.png"
    },
     {
        quote: "I was skeptical at first, but the results speak for themselves. Our keyword rankings have skyrocketed, and we're seeing a real impact on our bottom line.",
        name: "Jessica Rodriguez",
        title: "Founder, Creative Solutions",
        avatar: "https://placehold.co/100x100.png"
    }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
            <div>
                 <Badge variant="outline" className="mb-4 bg-card/50 border-border">Testimonials</Badge>
                 <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">What People Say About Us</h2>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="icon"><ArrowLeft className="w-4 h-4"/></Button>
                 <Button variant="outline" size="icon"><ArrowRight className="w-4 h-4"/></Button>
            </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-border">
                    <CardContent className="p-6">
                        <p className="mb-6">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person" />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
