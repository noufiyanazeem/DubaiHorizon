
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Phone, User, MessageSquareText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/cart-context";
import type { CartItem } from "@/contexts/cart-context";

const bookingFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }).regex(/^\+?[0-9\s-()]*$/, "Invalid phone number format."),
  travelDate: z.date({
    required_error: "A travel date is required.",
  }).min(new Date(new Date().setDate(new Date().getDate() -1)), "Travel date cannot be in the past."), // Allow today
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

// IMPORTANT: Replace this with your actual WhatsApp number (country code + number, no symbols)
const WHATSAPP_RECIPIENT_NUMBER = "YOUR_WHATSAPP_NUMBER_HERE"; // e.g., "971501234567"

export default function BookingForm() {
  const { toast } = useToast();
  const { clearCart, cartItems, totalCost } = useCart();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  function onSubmit(data: BookingFormValues) {
    const formattedDate = format(data.travelDate, "PPP");
    
    let itemsSummary = "Booked Items:\n";
    cartItems.forEach((item: CartItem) => {
      itemsSummary += `- ${item.name} (Qty: ${item.quantity})\n`;
    });
    const currency = cartItems[0]?.currency || 'AED';

    const message = `
Hello Dubai Horizon, I'd like to confirm my booking:

*Name:* ${data.name}
*Phone:* ${data.phone}
*Preferred Travel Date:* ${formattedDate}

${itemsSummary}
*Total Cost:* ${currency} ${totalCost.toFixed(2)}

Please confirm my booking or let me know the next steps.
Thank you!
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_RECIPIENT_NUMBER}?text=${encodedMessage}`;

    if (WHATSAPP_RECIPIENT_NUMBER === "YOUR_WHATSAPP_NUMBER_HERE") {
        toast({
            title: "WhatsApp Number Not Configured",
            description: "Please ask the developer to set the WhatsApp recipient number.",
            variant: "destructive",
            duration: 7000,
        });
        console.warn("WhatsApp recipient number is not configured in BookingForm.tsx");
        return;
    }

    // Open WhatsApp chat in a new tab
    if (typeof window !== "undefined") {
      window.open(whatsappUrl, '_blank');
    }
    
    toast({
      title: "Redirecting to WhatsApp!",
      description: `Please confirm your booking details for ${data.name} on WhatsApp.`,
      duration: 7000,
    });

    // Clear cart and reset form
    clearCart();
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="e.g. John Doe" {...field} className="pl-10" />
                </div>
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
              <FormLabel>Phone Number (with country code)</FormLabel>
              <FormControl>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="e.g. +971 50 123 4567" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="travelDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Preferred Travel Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() -1))} // disable past dates
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-3 shadow-md hover:shadow-lg transition-all duration-200"
        >
          <MessageSquareText className="mr-2 h-5 w-5" />
          Confirm & Send via WhatsApp
        </Button>
      </form>
    </Form>
  );
}

