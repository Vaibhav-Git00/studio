"use client";

import Image from "next/image";
import type { FoodItem } from "@/lib/data";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { useCart } from "@/context/CartContext";
import { PlusCircle } from "lucide-react";

export function FoodItemCard({ item }: { item: FoodItem }) {
  const { addToCart } = useCart();

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full">
            <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                data-ai-hint={item.dataAiHint}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg font-headline mb-1">{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="text-xl font-bold">₹{item.price.toFixed(2)}</p>
        <Button onClick={() => addToCart(item)} size="sm">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
