import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
    {
        name: "Basic",
        price: "$0",
        description: "For individuals and small teams.",
        features: ["1 Project", "Basic Analytics", "Limited Support"],
        buttonText: "Start for Free",
        isPopular: false
    },
    {
        name: "Pro",
        price: "$19",
        description: "For growing businesses.",
        features: ["10 Projects", "Advanced Analytics", "Priority Support", "API Access"],
        buttonText: "Start a Free Trial",
        isPopular: true
    },
    {
        name: "Premium",
        price: "$39",
        description: "For large enterprises.",
        features: ["Unlimited Projects", "Full Analytics Suite", "Dedicated Support", "Custom Integrations"],
        buttonText: "Contact Sales",
        isPopular: false
    }
]

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 md:py-32">
            <div className="container mx-auto px-4">
                <div className="text-left max-w-3xl">
                    <Badge variant="outline" className="mb-4 bg-card/50 border-border">Pricing</Badge>
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 font-display">Flexible Pricing for Every Business</h2>
                    <p className="text-lg text-muted-foreground">
                        Our pricing is designed to be as flexible as our tools. Choose the plan that's right for you.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-5xl">
                    {pricingTiers.map((tier) => (
                        <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary' : 'border-border'} bg-card/50 backdrop-blur-sm`}>
                            <CardHeader>
                                <CardTitle className="font-bold">{tier.name}</CardTitle>
                                <div>
                                    <span className="text-4xl font-bold">{tier.price}</span>
                                    {tier.name !== 'Basic' && <span className="text-muted-foreground">/month</span>}
                                </div>
                                <CardDescription>{tier.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <ul className="space-y-3">
                                    {tier.features.map(feature => (
                                        <li key={feature} className="flex items-center">
                                            <Check className="w-4 h-4 mr-2 text-primary" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button className={`w-full ${tier.isPopular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}`} variant={tier.isPopular ? 'default' : 'outline'}>
                                    {tier.buttonText}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
