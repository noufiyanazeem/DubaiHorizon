"use client";

import { useState } from 'react';
import ItineraryForm from '@/components/ai/itinerary-form';
import { suggestItinerary } from '@/ai/flows/ai-itinerary-suggestions';
import type { AiItinerarySuggestionsInput, AiItinerarySuggestionsOutput } from '@/ai/flows/ai-itinerary-suggestions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';

export default function AiItineraryPage() {
  const [itinerary, setItinerary] = useState<AiItinerarySuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: AiItinerarySuggestionsInput) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const result = await suggestItinerary(data);
      setItinerary(result);
    } catch (err) {
      console.error("Error generating itinerary:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold mb-2">AI Itinerary Planner</h1>
        <p className="text-muted-foreground text-lg">
          Let our AI craft a personalized Dubai itinerary just for you!
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-primary" />
            Tell Us About Your Dream Trip
          </CardTitle>
          <CardDescription>
            Provide your interests, trip duration, and budget, and our AI will suggest a plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ItineraryForm onSubmit={handleSubmit} isLoading={isLoading} />
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error Generating Itinerary</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
        <Card>
          <CardHeader>
            <CardTitle>Generating Your Itinerary...</CardTitle>
            <CardDescription>Our AI is hard at work. This might take a moment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-6 w-1/2 mt-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      )}

      {itinerary && !isLoading && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Your Personalized Dubai Itinerary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none text-foreground/90 whitespace-pre-line">
              {itinerary.itinerary}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
