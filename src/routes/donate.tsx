import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CheckCircle2, Heart, Loader2 } from "lucide-react";
import { saveDonation } from "@/lib/admin-store";

export const Route = createFileRoute("/donate")({
  component: DonatePage,
});

const presetAmounts = {
  USD: [10, 25, 50, 100, 250, 500],
  NGN: [5000, 10000, 25000, 50000, 100000, 250000]
};

const donationSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  customAmount: z.string().optional(),
});

type DonationValues = z.infer<typeof donationSchema>;

function DonatePage() {
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [currency, setCurrency] = useState<"USD" | "NGN">("USD");
  const [selectedAmount, setSelectedAmount] = useState<number | "custom">(50);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCurrencyChange = (v: "USD" | "NGN") => {
    setCurrency(v);
    setSelectedAmount(presetAmounts[v][2]);
  };

  const form = useForm<DonationValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      customAmount: "",
    },
  });

  const onSubmit = async (data: DonationValues) => {
    setIsSubmitting(true);
    
    const amount = selectedAmount === "custom" ? parseFloat(data.customAmount || "0") : selectedAmount;
    
    if (!amount || amount <= 0) {
      form.setError("customAmount", { message: "Please enter a valid amount" });
      setIsSubmitting(false);
      return;
    }

    // Simulate API call to payment provider (e.g. Stripe Checkout)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Processing donation:", { type: donationType, currency, amount, ...data });
    
    saveDonation({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      amount,
      currency,
      donationType,
      date: new Date().toISOString(),
    });
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-16 min-h-screen flex items-center justify-center bg-muted/30">
        <div className="container-pa max-w-lg text-center bg-card p-10 rounded-2xl border border-border shadow-lg">
          <Heart className="h-16 w-16 text-red-500 mx-auto mb-6 fill-red-500" />
          <h1 className="text-3xl font-bold mb-4">Thank You for Your Donation!</h1>
          <p className="text-muted-foreground mb-8">
            Your generous support helps us empower women and drive positive change across Africa. A receipt has been sent to your email.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full">
            Make Another Donation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 min-h-screen bg-muted/30">
      <div className="container-pa max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Empower Women. <br/>
              <span className="text-gold">Transform Africa.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Your donation directly supports our grassroots programs, leadership training, and educational initiatives for women across the continent. Together, we can build a more equitable future.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Grassroots Impact</h3>
                  <p className="text-muted-foreground">90% of your donation goes directly to field operations and community projects.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Transparent Reporting</h3>
                  <p className="text-muted-foreground">Receive annual reports detailing the exact impact of your contribution.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-xl">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Tabs defaultValue="one-time" onValueChange={(v) => setDonationType(v as "one-time" | "monthly")} className="w-full">
                <TabsList className="grid w-full grid-cols-2 p-1 bg-muted rounded-full">
                  <TabsTrigger value="one-time" className="rounded-full py-2 text-sm">One Time</TabsTrigger>
                  <TabsTrigger value="monthly" className="rounded-full py-2 text-sm">Monthly</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <Tabs defaultValue="USD" onValueChange={(v) => handleCurrencyChange(v as "USD" | "NGN")} className="w-full">
                <TabsList className="grid w-full grid-cols-2 p-1 bg-muted rounded-full">
                  <TabsTrigger value="USD" className="rounded-full py-2 text-sm">USD ($)</TabsTrigger>
                  <TabsTrigger value="NGN" className="rounded-full py-2 text-sm">NGN (₦)</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-muted-foreground mb-4">Select an amount</h3>
              <div className="grid grid-cols-3 gap-3">
                {(presetAmounts[currency] as number[]).map((amount: number) => (
                  <Button
                    key={amount}
                    type="button"
                    variant={selectedAmount === amount ? "default" : "outline"}
                    className={`h-14 text-lg font-semibold rounded-xl ${
                      selectedAmount === amount ? "bg-gold hover:bg-orange-pa text-white border-transparent" : "border-border hover:border-gold hover:text-gold"
                    }`}
                    onClick={() => setSelectedAmount(amount)}
                  >
                    {currency === "USD" ? "$" : "₦"}{amount.toLocaleString()}
                  </Button>
                ))}
                <Button
                  type="button"
                  variant={selectedAmount === "custom" ? "default" : "outline"}
                  className={`h-14 text-lg font-semibold rounded-xl col-span-3 ${
                    selectedAmount === "custom" ? "bg-gold hover:bg-orange-pa text-white border-transparent" : "border-border hover:border-gold hover:text-gold"
                  }`}
                  onClick={() => setSelectedAmount("custom")}
                >
                  Custom Amount
                </Button>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                {selectedAmount === "custom" && (
                  <FormField
                    control={form.control}
                    name="customAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Enter Amount ({currency === "USD" ? "$" : "₦"})</FormLabel>
                        <FormControl>
                          <Input placeholder={currency === "USD" ? "100.00" : "50000"} type="number" step="0.01" min="1" className="h-12 text-lg" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane" className="h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" className="h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="jane.doe@example.com" type="email" className="h-11" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-14 bg-foreground hover:bg-black text-white text-lg rounded-xl font-semibold shadow-md transition-transform active:scale-[0.98]" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Donate ${selectedAmount !== "custom" ? `${currency === "USD" ? "$" : "₦"}${selectedAmount.toLocaleString()}` : ""} ${donationType === "monthly" ? "Monthly" : ""}`
                  )}
                </Button>
                
                <p className="text-center text-xs text-muted-foreground mt-4">
                  Secure payment processing powered by our partners.
                </p>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </div>
  );
}
