import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <Badge
              variant="outline"
              className="mb-4 bg-card/50 border-border"
            >
              Our Achievements
            </Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 font-display">
              Proven SEO Results You Can Trust
            </h2>
            <p className="text-lg text-muted-foreground">
              From startups to industry leaders, we've helped businesses
              achieve remarkable results in record time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 -rotate-3">
            <Card className="bg-card/50 backdrop-blur-sm border-border p-6 transform hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center text-center p-0">
                <p className="text-4xl font-bold">200%</p>
                <p className="text-sm text-muted-foreground">Organic Traffic</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 backdrop-blur-sm border-border p-6 transform hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center text-center p-0">
                <p className="text-4xl font-bold">50K+</p>
                <p className="text-sm text-muted-foreground">Keywords Ranked</p>
              </CardContent>
            </Card>
             <Card className="bg-card/50 backdrop-blur-sm border-border p-6 col-span-2 transform hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center text-center p-0">
                <p className="text-4xl font-bold">10k+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
