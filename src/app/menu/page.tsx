"use client";

import { foodItems } from "@/lib/data";
import { Header } from "@/components/Header";
import { FoodItemCard } from "@/components/FoodItemCard";
import { useState } from "react";
import { CartSheet } from "@/components/CartSheet";

export default function MenuPage() {
  const [isCartOpen, setCartOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl font-headline font-bold mb-2">
          Explore Our Menu
        </h1>
        <p className="text-muted-foreground mb-8">
          Deliciousness is just a few clicks away. Choose from our wide range of dishes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {foodItems.map((item) => (
            <FoodItemCard key={item.id} item={item} />
          ))}
        </div>
      </main>
      <CartSheet open={isCartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}
