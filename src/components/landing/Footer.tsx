import { Button } from "@/components/ui/button";
import { GanttChartSquare } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                     <Link href="/" className="mr-6 flex items-center space-x-2">
                        <GanttChartSquare className="h-6 w-6" />
                        <span className="font-bold text-lg">SEOtalos</span>
                    </Link>
                    <p className="text-muted-foreground mt-4 max-w-sm">
                        The ultimate analytics app to boost your website's SEO performance and climb search rankings.
                    </p>
                </div>
                 <div className="flex justify-start md:justify-end items-start">
                     <Button>Start Free Trial</Button>
                </div>
            </div>
             <div className="flex flex-col md:flex-row justify-between items-center mt-8 border-t border-border pt-8">
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SEOtalos. All rights reserved.</p>
                <div className="flex gap-4 text-sm text-muted-foreground mt-4 md:mt-0">
                    <Link href="#" className="hover:text-foreground">Privacy</Link>
                    <Link href="#" className="hover:text-foreground">Legal</Link>
                    <Link href="#" className="hover:text-foreground">Terms</Link>
                    <Link href="#" className="hover:text-foreground">Sitemap</Link>
                </div>
            </div>
        </div>
    </footer>
  );
}
