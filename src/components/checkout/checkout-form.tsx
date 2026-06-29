"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { createOrderAction, validateCouponAction } from "@/actions/order-actions";
import { formatPrice } from "@/utils";
import { FadeIn } from "@/components/motion";
import { DEFAULT_COUNTRY, PAKISTAN_PROVINCES } from "@/lib/constants/pakistan";
import { getCurrentPosition, reverseGeocode } from "@/lib/geolocation";

const emptyAddress = {
  fullName: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  phone: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [shipping, setShipping] = useState(emptyAddress);

  const subtotal = getTotal();
  const total = subtotal - discount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    const result = await validateCouponAction(couponCode, subtotal);
    if (result.success && result.data) {
      setDiscount(result.data.discount);
      setAppliedCoupon(result.data.code);
      toast.success("Coupon applied!");
    } else {
      toast.error(result.error ?? "Invalid coupon");
    }
  };

  const handleUseLocation = async () => {
    setLocating(true);
    try {
      const position = await getCurrentPosition();
      const { latitude, longitude } = position.coords;
      const geocoded = await reverseGeocode(latitude, longitude);
      setShipping((prev) => ({
        ...prev,
        address: geocoded.address ?? prev.address,
        city: geocoded.city ?? prev.city,
        state: geocoded.state ?? prev.state,
        zipCode: geocoded.zipCode ?? prev.zipCode,
      }));
      toast.success("Location detected — address fields updated");
    } catch (err) {
      const message =
        err instanceof GeolocationPositionError
          ? err.code === err.PERMISSION_DENIED
            ? "Location permission denied. Please enable it in your browser settings."
            : "Could not detect your location. Please enter your address manually."
          : err instanceof Error
            ? err.message
            : "Could not detect your location";
      toast.error(message);
    } finally {
      setLocating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.set("country", DEFAULT_COUNTRY);
    formData.set("items", JSON.stringify(items.map((i) => ({
      productId: i.productId,
      quantity: i.quantity,
      price: i.price,
    }))));
    if (appliedCoupon) formData.set("couponCode", appliedCoupon);

    const result = await createOrderAction(formData);

    if (result.success) {
      clearCart();
      toast.success("Order placed successfully!");
      router.push(`/account/orders`);
    } else {
      toast.error(result.error ?? "Failed to place order");
    }
    setLoading(false);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Your cart is empty</p>
        <Button asChild className="mt-4">
          <a href="/products">Continue Shopping</a>
        </Button>
      </div>
    );
  }

  return (
    <FadeIn>
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card className="premium-card border-0 shadow-none">
          <CardContent className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-card-title text-xl">Shipping</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleUseLocation}
                disabled={locating}
                className="gap-2"
              >
                {locating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <MapPin className="h-4 w-4" />
                )}
                {locating ? "Detecting..." : "Use my location"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Delivering across Pakistan only. Prices shown in PKR.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  required
                  className="h-12 rounded-xl"
                  value={shipping.fullName}
                  onChange={(e) => setShipping((s) => ({ ...s, fullName: e.target.value }))}
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  name="address"
                  required
                  value={shipping.address}
                  onChange={(e) => setShipping((s) => ({ ...s, address: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  name="city"
                  required
                  value={shipping.city}
                  onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="state">Province</Label>
                <Input
                  id="state"
                  name="state"
                  required
                  list="provinces"
                  placeholder="e.g. Punjab"
                  value={shipping.state}
                  onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))}
                />
                <datalist id="provinces">
                  {PAKISTAN_PROVINCES.map((p) => (
                    <option key={p} value={p} />
                  ))}
                </datalist>
              </div>
              <div>
                <Label htmlFor="zipCode">Postal Code</Label>
                <Input
                  id="zipCode"
                  name="zipCode"
                  required
                  value={shipping.zipCode}
                  onChange={(e) => setShipping((s) => ({ ...s, zipCode: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  name="country"
                  readOnly
                  value={DEFAULT_COUNTRY}
                  className="bg-muted"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="03XX XXXXXXX"
                  value={shipping.phone}
                  onChange={(e) => setShipping((s) => ({ ...s, phone: e.target.value }))}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="premium-card p-6 sm:p-8">
            <h2 className="text-card-title text-xl mb-4">Payment</h2>
            <div className="rounded-xl border border-border p-5 bg-accent/50">
              <p className="font-semibold">Cash on delivery</p>
              <p className="text-small text-muted-foreground mt-1">Pay when your order arrives</p>
            </div>
        </div>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="premium-card p-6 sm:p-8 space-y-5">
            <h2 className="text-card-title text-xl">Summary</h2>
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <Separator />
            <div className="flex gap-2">
              <Input
                placeholder="Coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={handleApplyCoupon}>
                Apply
              </Button>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount ({appliedCoupon})</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-primary">{formatPrice(total)}</span>
            </div>
            <Button type="submit" className="btn-premium w-full h-14" disabled={loading}>
              {loading ? "Placing order..." : "Place order"}
            </Button>
          </div>
      </div>
    </form>
    </FadeIn>
  );
}
