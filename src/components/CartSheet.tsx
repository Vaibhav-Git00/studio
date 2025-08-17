"use client";

import { useCart, CartItem } from "@/context/CartContext";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "./ui/sheet";
import { Separator } from "./ui/separator";
import Image from "next/image";
import { Minus, Plus, Trash2, X, ShoppingCart, Check } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { createRazorpayOrder } from "@/ai/flows/razorpay-flow";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function CartItemRow({ item }: { item: CartItem }) {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex items-center gap-4 py-3">
            <div className="relative h-16 w-16 overflow-hidden rounded-md">
                <Image src={item.image} alt={item.name} fill className="object-cover" data-ai-hint={item.dataAiHint} />
            </div>
            <div className="flex-1">
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-sm text-muted-foreground">₹{item.price}</p>
                <div className="mt-2 flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span>{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="text-right">
                <p className="font-semibold">₹{item.price * item.quantity}</p>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}

export function CartSheet({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { cartItems, subtotal, tax, discount, total, itemCount } = useCart();
  const [isCheckoutModalOpen, setCheckoutModalOpen] = useState(false);

  const handleCheckout = () => {
    onOpenChange(false);
    setCheckoutModalOpen(true);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="flex w-full flex-col sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="font-headline">Your Cart ({itemCount})</SheetTitle>
          </SheetHeader>
          {itemCount > 0 ? (
            <>
              <ScrollArea className="flex-1 -mx-6">
                <div className="px-6">
                  {cartItems.map(item => <CartItemRow key={item.id} item={item} />)}
                </div>
              </ScrollArea>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (5%)</span>
                  <span>₹{tax}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-primary font-semibold">
                    <span>🎉 Yay! 10% discount applied.</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
              <SheetFooter className="mt-4">
                <Button onClick={handleCheckout} className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
              </SheetFooter>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
              <ShoppingCart className="h-16 w-16 text-muted-foreground" />
              <h3 className="text-xl font-semibold">Your cart is empty</h3>
              <p className="text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
              <SheetClose asChild>
                <Button>Continue Shopping</Button>
              </SheetClose>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <CheckoutModal open={isCheckoutModalOpen} onOpenChange={setCheckoutModalOpen} totalAmount={total} />
    </>
  );
}

function CheckoutModal({ open, onOpenChange, totalAmount }: { open: boolean, onOpenChange: (open: boolean) => void, totalAmount: number }) {
  const router = useRouter();
  const { clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');

  const handlePayment = async () => {
    if (!user) {
       toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to proceed to checkout.',
      });
      return;
    }
    
    setPaymentState('processing');
    try {
      const order = await createRazorpayOrder({
        amount: Math.round(totalAmount * 100), // Amount in paise
        currency: 'INR',
      });

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Tastebud Transit',
        description: 'Food Order Payment',
        order_id: order.id,
        handler: function (response: any) {
          setPaymentState('success');
          setTimeout(() => {
            const orderId = response.razorpay_order_id;
            clearCart();
            onOpenChange(false);
            router.push(`/order/${orderId}`);
          }, 1500);
        },
        prefill: {
          name: user.displayName || 'Customer',
          email: user.email,
          contact: '9999999999',
        },
        notes: {
          address: 'Test Corporate Address',
        },
        theme: {
          color: '#F56565',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        console.error(response.error);
        toast({
          variant: 'destructive',
          title: 'Payment Failed',
          description: response.error.description,
        });
        setPaymentState('failed');
      });
      rzp.open();
    } catch (error) {
      console.error('Checkout error:', error);
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not initiate checkout. Please try again.',
      });
      setPaymentState('failed');
    }
  };
  
  const resetState = (isOpen: boolean) => {
    onOpenChange(isOpen);
    if (!isOpen) {
      setTimeout(() => setPaymentState('idle'), 300);
    }
  }

  return (
    <Dialog open={open} onOpenChange={resetState}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Checkout</DialogTitle>
          <DialogDescription>
            {paymentState === 'idle' && 'Confirm your payment to place the order.'}
            {paymentState === 'processing' && 'Preparing your order for payment...'}
            {paymentState === 'success' && 'Payment successful! Redirecting...'}
            {paymentState === 'failed' && 'Payment failed. Please try again.'}
          </DialogDescription>
        </DialogHeader>

        {paymentState === 'idle' && (
          <>
            <div className="my-4 text-center">
              <p className="text-muted-foreground">You are paying</p>
              <p className="text-5xl font-bold font-headline">₹{totalAmount}</p>
            </div>
            <DialogFooter>
              <Button onClick={handlePayment} className="w-full" size="lg">
                Pay with Razorpay
              </Button>
            </DialogFooter>
          </>
        )}

        {paymentState === 'processing' && (
          <div className="flex flex-col items-center justify-center h-40 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">Please wait...</p>
          </div>
        )}

        {paymentState === 'success' && (
          <div className="flex flex-col items-center justify-center h-40 gap-4">
            <div className="h-16 w-16 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="h-10 w-10 text-white" />
            </div>
            <p className="text-green-600 font-semibold">Order Placed Successfully!</p>
          </div>
        )}
        
        {paymentState === 'failed' && (
          <div className="flex flex-col items-center justify-center h-40 gap-4">
            <div className="h-16 w-16 bg-red-500 rounded-full flex items-center justify-center">
                <X className="h-10 w-10 text-white" />
            </div>
            <p className="text-red-600 font-semibold">Oh no, something went wrong.</p>
            <Button onClick={handlePayment} className="w-full">
                Try Again
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
