import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 mt-20">
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                     <Link href="/" className="mr-6 flex items-center">
                        <Image
                          src="/images/Untitled desidrgtgn.png"
                          alt="R3ACTR Logo"
                          width={150}
                          height={30}
                        />
                    </Link>
                    <p className="text-muted-foreground mt-4 max-w-sm">
                       Accelerate your development workflow.
                    </p>
                </div>
                 <div className="flex justify-start md:justify-end items-start">
                     <Button>Get Started</Button>
                </div>
            </div>
             <div className="flex flex-col md:flex-row justify-between items-center mt-8 border-t border-border/40 pt-8">
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} R3ACTR. All rights reserved.</p>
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
