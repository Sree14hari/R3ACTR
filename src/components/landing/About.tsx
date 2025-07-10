import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s'}}></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold">About R3CTR</h2>
            <p className="text-lg text-muted-foreground mt-6">
              R3CTR is a visionary software development company dedicated to shaping the future. We specialize in building high-performance, secure, and innovative applications that empower businesses and individuals to achieve their full potential. Our team of experts is passionate about pushing the boundaries of technology to deliver solutions that are not just effective, but truly revolutionary.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="animate-float glassmorphism glow-border">
              <CardContent className="p-6">
                <h3 className="font-headline text-2xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground mt-2">To build the tools that power the next generation of ideas.</p>
              </CardContent>
            </Card>
            <Card className="animate-float glassmorphism glow-border" style={{ animationDelay: '200ms' }}>
              <CardContent className="p-6">
                <h3 className="font-headline text-2xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground mt-2">A future where technology seamlessly integrates with human ambition.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
