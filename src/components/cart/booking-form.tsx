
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
import { CalendarIcon, Phone, User, MessageSquareText, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/cart-context";
import { db } from "@/lib/firebase"; // Import Firestore instance
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import type { CartItem } from "@/contexts/cart-context";
import { useState } from "react";


const bookingFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }).regex(/^\+?[0-9\s-()]*$/, "Invalid phone number format."),
  travelDate: z.date({
    required_error: "A travel date is required.",
  }).min(new Date(new Date().setDate(new Date().getDate() -1)), "Travel date cannot be in the past."), // Allow today
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function BookingForm() {
  const { toast } = useToast();
  const { cartItems, totalCost, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  async function onSubmit(data: BookingFormValues) {
    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before booking.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const bookingData = {
      ...data,
      travelDate: format(data.travelDate, "yyyy-MM-dd"), // Store date as string for easier querying if needed
      items: cartItems.map((item: CartItem) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        currency: item.currency,
      })),
      totalCost,
      currency: cartItems[0]?.currency || 'AED',
      status: "pending", // Default status
      createdAt: serverTimestamp(),
    };

    try {
      // Ensure Firebase is configured
      if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
        console.error("Firebase configuration is missing. Booking will not be saved to the database.");
        toast({
          title: "Configuration Error",
          description: "Firebase is not configured. Please contact support. Your booking was not saved.",
          variant: "destructive",
          duration: 7000,
        });
        setIsSubmitting(false);
        return;
      }

      const docRef = await addDoc(collection(db, "bookings"), bookingData);
      console.log("Booking saved with ID: ", docRef.id);

      toast({
        title: "Booking Confirmed!",
        description: `Thank you, ${data.name}. Your booking for ${format(data.travelDate, "PPP")} has been received. We will contact you shortly.`,
        duration: 7000,
      });

      clearCart();
      form.reset();
    } catch (error) {
      console.error("Error adding document: ", error);
      toast({
        title: "Booking Failed",
        description: "There was an error saving your booking. Please try again or contact support.",
        variant: "destructive",
        duration: 7000,
      });
    } finally {
      setIsSubmitting(false);
    }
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
                  <Input placeholder="e.g. John Doe" {...field} className="pl-10" disabled={isSubmitting} />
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
                  <Input placeholder="e.g. +971 50 123 4567" {...field} className="pl-10" disabled={isSubmitting} />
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
                      disabled={isSubmitting}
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
                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() -1))} 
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
          disabled={isSubmitting || cartItems.length === 0}
        >
          {isSubmitting ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <MessageSquareText className="mr-2 h-5 w-5" />
          )}
          {isSubmitting ? "Processing..." : "Confirm Booking"}
        </Button>
      </form>
    </Form>
  );
}
