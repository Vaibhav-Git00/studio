"use client";

import { useState, useEffect } from "react";
import { deliveryPartners } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { MapPin, User, Utensils } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function OrderTrackingPage() {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Placing your order...");
  const [partner, setPartner] = useState<string | null>(null);
  const params = useParams();
  const orderId = params.orderId;

  useEffect(() => {
    const totalDuration = 10000;
    const intervalTime = 100;
    let elapsedTime = 0;

    const interval = setInterval(() => {
      elapsedTime += intervalTime;
      const currentProgress = (elapsedTime / totalDuration) * 100;
      setProgress(currentProgress);

      if (currentProgress < 30) {
        setStatusText("Confirming payment with restaurant...");
      } else if (currentProgress < 70) {
        setStatusText("Preparing your delicious meal...");
      } else {
        setStatusText("Finding a delivery partner for you...");
      }

      if (elapsedTime >= totalDuration) {
        clearInterval(interval);
        const randomPartner = deliveryPartners[Math.floor(Math.random() * deliveryPartners.length)];
        setPartner(randomPartner);
        setStatusText("Partner assigned! Your order is on the way.");
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-2xl">
        <div className="flex justify-center mb-6">
           <Utensils className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-headline text-center mb-2 font-bold">
          {partner ? "Your Order is on the Way!" : "We're on it!"}
        </h1>
        <p className="text-center text-muted-foreground mb-8">
            Order ID: #{orderId}
        </p>
        
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="font-headline text-center">{statusText}</CardTitle>
            </CardHeader>
            <CardContent>
                {!partner ? (
                    <div className="space-y-4">
                        <Progress value={progress} className="w-full" />
                        <div className="flex justify-center animate-pulse">
                           <MapPin className="h-24 w-24 text-primary/30" />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                      <div className="animate-fade-in">
                        <div className="w-full h-64 bg-muted rounded-lg overflow-hidden">
                           <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.433285758!2d-0.2416812864604904!3d51.52877184094184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon!5e0!3m2!1sen!2suk!4v1624803309214!5m2!1sen!2suk"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Dummy Map"
                            ></iframe>
                        </div>
                        <Separator className="my-6"/>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <div className="p-3 bg-accent rounded-full">
                                <User className="h-6 w-6 text-accent-foreground" />
                               </div>
                               <div>
                                  <p className="text-muted-foreground">Your Delivery Partner</p>
                                  <p className="text-lg font-bold">{partner}</p>
                               </div>
                            </div>
                            <Button variant="outline">Contact</Button>
                        </div>
                      </div>
                    </div>
                )}
            </CardContent>
        </Card>
        
        <div className="mt-8 text-center">
            <Button asChild>
                <Link href="/menu">Order More Food</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
