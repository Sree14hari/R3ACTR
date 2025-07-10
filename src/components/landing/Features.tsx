import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import { Google } from "@/components/icons/Google";

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-left max-w-3xl">
          <Badge
            variant="outline"
            className="mb-4 bg-card/50 border-border"
          >
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 font-display">
            SEO Tool That Delivers Real Results
          </h2>
          <p className="text-lg text-muted-foreground">
            Our proven methods help you climb search rankings faster than ever,
            with no technical skills required.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          <Card className="bg-card/50 backdrop-blur-sm border-border p-6">
            <p className="text-sm font-semibold mb-2">Customer visits</p>
            <p className="text-sm text-muted-foreground">********</p>
             <Image
                src="https://placehold.co/600x200.png"
                width={600}
                height={200}
                alt="customer visits graph"
                className="rounded-lg mt-4 opacity-50"
                data-ai-hint="dark graph"
              />
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-border p-6">
            <p className="text-sm font-semibold mb-2">Page Funnels</p>
            <p className="text-sm text-muted-foreground">********</p>
             <Image
                src="https://placehold.co/600x200.png"
                width={600}
                height={200}
                alt="page funnels graph"
                className="rounded-lg mt-4 opacity-50"
                data-ai-hint="dark funnel"
              />
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-border p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold mb-2">12.8k views</p>
                <p className="text-sm text-muted-foreground">3.2k clicks</p>
              </div>
              <Badge variant="outline" className="text-green-400 border-green-400/50">+12%</Badge>
            </div>
             <Image
                src="https://placehold.co/600x200.png"
                width={600}
                height={200}
                alt="views and clicks graph"
                className="rounded-lg mt-4 opacity-50"
                data-ai-hint="dark graph"
              />
          </Card>
           <Card className="bg-card/50 backdrop-blur-sm border-border flex flex-col justify-center items-start p-6">
                <p className="text-sm text-muted-foreground mb-4">Connect with</p>
                <div className="flex items-center gap-2">
                    <Google className="h-8 w-auto" />
                    <h3 className="text-xl font-bold">Google</h3>
                </div>
                <p className="text-muted-foreground mt-1">Search Console</p>
          </Card>
           <Card className="bg-card/50 backdrop-blur-sm border-border p-6 relative overflow-hidden col-span-1 lg:col-span-2">
                <div className="space-y-4">
                    <div className="bg-background/50 p-3 rounded-lg flex justify-between items-center">
                        <span>/your-page</span>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">12.8k views <TrendingUp className="w-4 h-4 text-green-500"/></div>
                    </div>
                     <div className="bg-background/50 p-3 rounded-lg flex justify-between items-center">
                        <span>/another-page</span>
                         <div className="flex items-center gap-2 text-xs text-muted-foreground">9.2k views <TrendingUp className="w-4 h-4 text-green-500"/></div>
                    </div>
                     <div className="bg-background/50 p-3 rounded-lg flex justify-between items-center">
                        <span>/blog/some-post</span>
                         <div className="flex items-center gap-2 text-xs text-muted-foreground">8.1k views <TrendingUp className="w-4 h-4 text-green-500"/></div>
                    </div>
                </div>
           </Card>
        </div>
      </div>
    </section>
  );
}
