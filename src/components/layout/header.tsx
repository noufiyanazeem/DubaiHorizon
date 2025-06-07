
"use client";

import Link from 'next/link';
import { ShoppingCart, Heart, Menu, Compass } from 'lucide-react';
import MainNav from './main-nav';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/contexts/wishlist-context';
import { useCart } from '@/contexts/cart-context';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

export default function Header() {
  const { wishlistItems } = useWishlist();
  const { totalItems: cartTotalItems } = useCart();
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  const MobileNav = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <nav className="grid gap-6 text-lg font-medium mt-8">
          <SheetClose asChild>
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary">
              <Compass className="h-5 w-5" /> Home
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/destinations" className="flex items-center gap-2 text-foreground hover:text-primary">
              <Compass className="h-5 w-5" /> Destinations
            </Link>
          </SheetClose>
           <SheetClose asChild>
            <Link href="/ai-itinerary" className="flex items-center gap-2 text-foreground hover:text-primary">
                <Compass className="h-5 w-5" /> AI Itinerary
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/wishlist" className="flex items-center gap-2 text-foreground hover:text-primary">
              <Heart className="h-5 w-5" /> Wishlist ({mounted ? wishlistItems.length : 0})
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/cart" className="flex items-center gap-2 text-foreground hover:text-primary">
              <ShoppingCart className="h-5 w-5" /> Cart ({mounted ? cartTotalItems : 0})
            </Link>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center">
          {/* Conditionally render MobileNav based on isMobile and mounted state */}
          {isMobile && mounted && <MobileNav />}
          <Link href="/" className="flex items-center space-x-2 ml-2 md:ml-0">
            <Compass className="h-7 w-7 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">Dubai Dreamscapes</span>
          </Link>
        </div>

        <MainNav />

        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link href="/wishlist" aria-label="Wishlist">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              {/* Conditionally render badge based on mounted state and item count */}
              {mounted && wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground">
                  {wishlistItems.length}
                </span>
              )}
            </Button>
          </Link>
          <Link href="/cart" aria-label="Cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {/* Conditionally render badge based on mounted state and item count */}
              {mounted && cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground">
                  {cartTotalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
