import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Hotel, ArrowLeft, Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
};

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Classic Burger",
    description: "Angus beef patty, lettuce, tomato, cheese",
    price: 1800,
    category: "Mains",
  },
  {
    id: "2",
    name: "Caesar Salad",
    description: "Romaine, parmesan, croutons, caesar dressing",
    price: 1200,
    category: "Salads",
  },
  {
    id: "3",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, tomato sauce",
    price: 1600,
    category: "Mains",
  },
  {
    id: "4",
    name: "Club Sandwich",
    description: "Turkey, bacon, lettuce, tomato, mayo",
    price: 1400,
    category: "Sandwiches",
  },
];

export default function GuestOrders() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");

  const addToCart = (itemId: string) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find((i) => i.id === itemId);
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const handleSubmitOrder = () => {
    if (Object.keys(cart).length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before ordering.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Order Placed",
      description: "Your order will be delivered to your room shortly.",
    });

    setCart({});
    setNotes("");
    setTimeout(() => navigate("/guest/dashboard"), 1500);
  };

  const cartItemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/guest/dashboard">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Hotel className="h-5 w-5 text-primary" />
            <span className="font-serif font-bold text-xl">MyStay</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-serif font-bold mb-2">Room Service Menu</h1>
          <p className="text-muted-foreground">
            Order delicious food delivered to your room
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Items */}
          <div className="lg:col-span-2 space-y-4">
            {menuItems.map((item) => (
              <Card key={item.id}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{item.name}</CardTitle>
                        <Badge variant="secondary">{item.category}</Badge>
                      </div>
                      <CardDescription>{item.description}</CardDescription>
                    </div>
                    <div className="text-lg font-semibold text-primary">
                      {formatPrice(item.price)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-2">
                    {cart[item.id] ? (
                      <>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          data-testid={`button-decrease-${item.id}`}
                          className="h-9 w-9"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center font-medium" data-testid={`quantity-${item.id}`}>
                          {cart[item.id]}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => addToCart(item.id)}
                          data-testid={`button-increase-${item.id}`}
                          className="h-9 w-9"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={() => addToCart(item.id)}
                        data-testid={`button-add-${item.id}`}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Cart */}
          <div className="lg:sticky lg:top-24 h-fit">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  <CardTitle>Your Order</CardTitle>
                  {cartItemCount > 0 && (
                    <Badge data-testid="badge-cart-count">{cartItemCount}</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.keys(cart).length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Your cart is empty
                  </p>
                ) : (
                  <>
                    <div className="space-y-3">
                      {Object.entries(cart).map(([itemId, quantity]) => {
                        const item = menuItems.find((i) => i.id === itemId);
                        if (!item) return null;
                        return (
                          <div key={itemId} className="flex justify-between text-sm">
                            <div className="flex-1">
                              <p className="font-medium">{item.name}</p>
                              <p className="text-muted-foreground">Qty: {quantity}</p>
                            </div>
                            <p className="font-medium">
                              {formatPrice(item.price * quantity)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any special instructions..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        data-testid="textarea-notes"
                      />
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary" data-testid="text-total">
                        {formatPrice(getCartTotal())}
                      </span>
                    </div>

                    <Button
                      className="w-full"
                      onClick={handleSubmitOrder}
                      data-testid="button-place-order"
                    >
                      Place Order
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
