import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Heart, Loader2, Lock } from "lucide-react";
import { getDonations, saveDonation } from "@/lib/admin-store";
import { confirmDonation, MIN_DONATION_NGN, startDonation } from "@/lib/api/donation.functions";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Pan African Women Projects" },
      { name: "description", content: "Support Pan African Women Projects with a secure naira donation via Paystack." },
    ],
  }),
  // Paystack redirects back here with ?reference=... after checkout.
  validateSearch: z.object({ reference: z.string().optional() }),
  component: DonatePage,
});

const PRESET_AMOUNTS = [5000, 10000, 25000, 50000, 100000, 250000];

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

function DonatePage() {
  const { reference } = Route.useSearch();
  if (reference) return <DonationResult reference={reference} />;
  return <DonationForm />;
}

function DonationForm() {
  const [amount, setAmount] = useState("10000");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const amountNum = Math.floor(Number(amount) || 0);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (amountNum < MIN_DONATION_NGN) {
      setError(`Please enter an amount of at least ${naira(MIN_DONATION_NGN)}.`);
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await startDonation({ data: { name: name.trim(), email: email.trim(), amount: amountNum } });
      if (!res.ok) {
        setError(res.message);
        setIsSubmitting(false);
        return;
      }
      window.location.href = res.authorizationUrl;
    } catch {
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-muted/30">
      <div className="container-pa max-w-xl">
        <div className="text-center mb-10">
          <Heart className="h-10 w-10 text-gold mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Support Our Work</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your donation supports programs that empower women across Africa.
          </p>
        </div>

        <form onSubmit={onSubmit} className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-xl space-y-6">
          <div>
            <Label className="text-base font-semibold">Choose an amount</Label>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {PRESET_AMOUNTS.map((preset) => {
                const selected = amountNum === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className={`h-12 rounded-xl border text-base font-semibold transition-colors ${
                      selected
                        ? "bg-gold border-gold text-white"
                        : "border-border hover:border-gold hover:text-gold"
                    }`}
                  >
                    {naira(preset)}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">₦</span>
              <Input
                aria-label="Amount in naira"
                type="number"
                inputMode="numeric"
                min={MIN_DONATION_NGN}
                step={1}
                placeholder="Or enter another amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-12 pl-9 text-lg"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="donor-name">Full name</Label>
            <Input id="donor-name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} className="h-11" autoComplete="name" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="donor-email">Email address</Label>
            <Input id="donor-email" type="email" placeholder="jane@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11" autoComplete="email" />
            <p className="text-xs text-muted-foreground">Your receipt will be sent here.</p>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg bg-red-50 text-red-700 p-3 text-sm">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-14 bg-gold hover:bg-orange-pa text-white text-lg rounded-xl font-semibold"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Redirecting to Paystack…
              </>
            ) : (
              `Donate ${amountNum >= MIN_DONATION_NGN ? naira(amountNum) : ""}`
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5" />
            Secure payment by Paystack — card, bank transfer or USSD
          </p>
        </form>
      </div>
    </div>
  );
}

type ResultState =
  | { status: "loading" }
  | { status: "success"; amount: number; email: string }
  | { status: "failed"; message: string };

function DonationResult({ reference }: { reference: string }) {
  const [state, setState] = useState<ResultState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    confirmDonation({ data: { reference } })
      .then((res) => {
        if (cancelled) return;
        if (!res.ok) {
          setState({ status: "failed", message: res.message });
          return;
        }
        // Record locally once per reference (Paystack dashboard remains the source of truth).
        if (!getDonations().some((d) => d.reference === res.reference)) {
          const [firstName = "", ...rest] = res.name.split(" ");
          saveDonation({
            firstName,
            lastName: rest.join(" "),
            email: res.email,
            amount: res.amount,
            currency: res.currency,
            donationType: "one-time",
            date: res.paidAt,
            reference: res.reference,
          });
        }
        setState({ status: "success", amount: res.amount, email: res.email });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "failed", message: "We couldn't confirm this payment." });
      });
    return () => {
      cancelled = true;
    };
  }, [reference]);

  return (
    <div className="pt-32 pb-16 min-h-screen flex items-center justify-center bg-muted/30">
      <div className="container-pa max-w-lg text-center bg-card p-10 rounded-2xl border border-border shadow-lg">
        {state.status === "loading" && (
          <>
            <Loader2 className="h-12 w-12 text-gold mx-auto mb-6 animate-spin" />
            <h1 className="text-2xl font-bold">Confirming your donation…</h1>
          </>
        )}

        {state.status === "success" && (
          <>
            <Heart className="h-16 w-16 text-red-500 mx-auto mb-6 fill-red-500" />
            <h1 className="text-3xl font-bold mb-4">Thank you!</h1>
            <p className="text-muted-foreground mb-8">
              Your donation of <strong className="text-foreground">{naira(state.amount)}</strong> was received.
              A receipt has been sent to {state.email}.
            </p>
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/">Back to home</Link>
            </Button>
          </>
        )}

        {state.status === "failed" && (
          <>
            <AlertCircle className="h-14 w-14 text-red-500 mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-4">Payment not completed</h1>
            <p className="text-muted-foreground mb-8">
              {state.message} If you were charged, please contact us with reference <code className="text-foreground">{reference}</code>.
            </p>
            <Button asChild className="rounded-full bg-gold hover:bg-orange-pa text-white">
              <Link to="/donate" search={{}}>Try again</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
