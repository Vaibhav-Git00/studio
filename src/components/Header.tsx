"use client";

import { ShoppingCart, User, Utensils } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between p-4">
        <Link href="/menu" className="flex items-center gap-2">
          <Utensils className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold font-headline">
            Tastebud Transit
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {user && (
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span className="text-sm font-medium">{user.name}</span>
              </div>
            )}
          <Button onClick={onCartClick} variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-6 w-6" />
            <span className="sr-only">Open Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-bold">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
