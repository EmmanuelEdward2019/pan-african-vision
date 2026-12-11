import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitRegistrationForm } from "@/lib/api/forms.functions";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

const regions = ["West Africa", "East Africa", "Southern Africa", "North Africa", "Central Africa"];

const registrationSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  region: z.string().min(1, "Region is required"),
  country: z.string().min(2, "Country is required"),
  interests: z.string().max(1000, "Please keep this under 1000 characters").optional(),
  website: z.string().optional(), // honeypot
});

type RegistrationValues = z.infer<typeof registrationSchema>;

function RegisterPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedType, setSubmittedType] = useState<"volunteer" | "member">("volunteer");
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      region: "",
      country: "",
      interests: "",
      website: "",
    },
  });

  const onSubmit = async (data: RegistrationValues, type: "volunteer" | "member") => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const res = await submitRegistrationForm({
        data: { ...data, type, interests: data.interests ?? "", website: data.website ?? "" },
      });
      if (!res.ok) {
        setServerError(res.message);
        return;
      }
      setSubmittedType(type);
      form.reset();
      setIsSubmitted(true);
    } catch {
      setServerError("Something went wrong. Please check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-16 min-h-screen flex items-center justify-center">
        <div className="container-pa max-w-lg text-center bg-card p-10 rounded-2xl border border-border shadow-lg">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">
            {submittedType === "volunteer" ? "Welcome aboard!" : "Application received!"}
          </h1>
          <p className="text-muted-foreground mb-8">
            Thank you for registering with Pan African Women Projects. We've sent a confirmation email to your inbox, and our team will be in touch with next steps.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full">
            Register Another Person
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 min-h-screen">
      <div className="container-pa max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Join Us</h1>
          <p className="text-muted-foreground text-lg">
            Become a part of our network as a volunteer or official member to help empower women across Africa.
          </p>
        </div>

        <Tabs defaultValue="volunteer" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="volunteer" className="text-base py-3">Volunteer Registration</TabsTrigger>
            <TabsTrigger value="membership" className="text-base py-3">Membership Registration</TabsTrigger>
          </TabsList>

          <TabsContent value="volunteer">
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-2xl font-semibold mb-6 text-gold">Volunteer with Us</h2>
              <RegistrationForm form={form} onSubmit={(d) => onSubmit(d, "volunteer")} isSubmitting={isSubmitting} serverError={serverError} type="volunteer" />
            </div>
          </TabsContent>

          <TabsContent value="membership">
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-2xl font-semibold mb-6 text-gold">Official Membership</h2>
              <RegistrationForm form={form} onSubmit={(d) => onSubmit(d, "member")} isSubmitting={isSubmitting} serverError={serverError} type="membership" />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function RegistrationForm({ 
  form, 
  onSubmit, 
  isSubmitting,
  serverError,
  type 
}: { 
  form: ReturnType<typeof useForm<RegistrationValues>>, 
  onSubmit: (d: RegistrationValues) => void,
  isSubmitting: boolean,
  serverError: string | null,
  type: string
}) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="Jane" {...field} />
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
                  <Input placeholder="Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="jane.doe@example.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+234 800 000 0000" type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="region"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Region</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a region" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region} value={region}>{region}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Country</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Nigeria" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="interests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{type === "volunteer" ? "Areas of Interest / Skills" : "Why do you want to join as a member?"}</FormLabel>
              <FormControl>
                <Input placeholder="Tell us more about yourself..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Honeypot: hidden from people, filled in by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website<input tabIndex={-1} autoComplete="off" {...form.register("website")} /></label>
        </div>

        {serverError && <p className="text-sm text-red-600">{serverError}</p>}

        <Button type="submit" className="w-full h-12 bg-gold hover:bg-orange-pa text-white text-lg rounded-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            `Register as ${type === "volunteer" ? "Volunteer" : "Member"}`
          )}
        </Button>
      </form>
    </Form>
  );
}
