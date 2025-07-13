import { Button } from "@/components/ui/button";
import { Grip } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 mt-20">
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                     <Link href="/" className="mr-6 flex items-center space-x-2">
                        <Grip className="h-6 w-6" />
                        <span className="font-bold text-lg">Monexo</span>
                    </Link>
                    <p className="text-muted-foreground mt-4 max-w-sm">
                       Your All-in-One Finance Management Platform
                    </p>
                </div>
                 <div className="flex justify-start md:justify-end items-start">
                     <Button className="bg-gradient-to-r from-pink-500 to-orange-400 text-white">Get Started</Button>
                </div>
            </div>
             <div className="flex flex-col md:flex-row justify-between items-center mt-8 border-t border-border/40 pt-8">
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Monexo. All rights reserved.</p>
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
