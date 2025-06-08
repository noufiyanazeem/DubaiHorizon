
"use client";

import { useState } from 'react';
import ItineraryForm from '@/components/ai/itinerary-form';
import { suggestItinerary } from '@/ai/flows/ai-itinerary-suggestions';
import type { AiItinerarySuggestionsInput, AiItinerarySuggestionsOutput } from '@/ai/flows/ai-itinerary-suggestions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles, CalendarDays, Copy } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface DaySection {
  title: string;
  content: string;
}

// Helper function to parse the itinerary text into day-based sections
function parseItineraryIntoDays(itineraryText: string | undefined | null): DaySection[] {
  if (!itineraryText || typeof itineraryText !== 'string') return [];

  const daySections: DaySection[] = [];
  // Regex to split by "Day X:" or "Day X -", keeping the delimiter part for the title.
  const parts = itineraryText.split(/(Day\s+\d+\s*[:-]?\s*)/gi);

  let introContent = "";
  // Check if the first part is NOT a "Day X" delimiter, meaning it's an introduction.
  if (parts.length > 0 && !parts[0].match(/^Day\s+\d+\s*[:-]?\s*/i)) {
    introContent = parts.shift()?.trim() || "";
  }

  if (introContent) {
    daySections.push({ title: "Trip Overview", content: introContent });
  }

  for (let i = 0; i < parts.length; i += 2) {
    const titleCandidate = parts[i]?.trim();
    const contentCandidate = parts[i + 1]?.trim();

    if (titleCandidate && contentCandidate) {
      // Clean up title by removing trailing colon or hyphen
      const cleanedTitle = titleCandidate.replace(/\s*[:\-\s]*$/, '');
      daySections.push({ title: cleanedTitle, content: contentCandidate });
    } else if (titleCandidate && !contentCandidate && i === parts.length - 1) {
      // If a title is the last part with no subsequent content
      const cleanedTitle = titleCandidate.replace(/\s*[:\-\s]*$/, '');
      daySections.push({ title: cleanedTitle, content: "Details for this section will appear here." });
    }
  }

  // If no "Day X" patterns were found but there's text, show it as a single item.
  if (daySections.length === 0 && itineraryText.trim()) {
    return [{ title: "Your Itinerary Plan", content: itineraryText }];
  }

  return daySections;
}


export default function AiItineraryPage() {
  const [itinerary, setItinerary] = useState<AiItinerarySuggestionsOutput | null>(null);
  const [parsedDays, setParsedDays] = useState<DaySection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (data: AiItinerarySuggestionsInput) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setParsedDays([]); // Reset parsed days

    try {
      const result = await suggestItinerary(data);
      setItinerary(result);
      if (result && result.itinerary) {
        setParsedDays(parseItineraryIntoDays(result.itinerary));
      } else {
        setParsedDays([]);
      }
    } catch (err) {
      console.error("Error generating itinerary:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
      setParsedDays([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (itinerary?.itinerary) {
      navigator.clipboard.writeText(itinerary.itinerary)
        .then(() => {
          toast({
            title: "Itinerary Copied!",
            description: "The travel plan has been copied to your clipboard.",
            duration: 3000,
          });
        })
        .catch(err => {
          console.error('Failed to copy text: ', err);
          toast({
            title: "Copy Failed",
            description: "Could not copy the itinerary. Please try again.",
            variant: "destructive",
            duration: 3000,
          });
        });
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
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-8 w-1/2 mt-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      )}

      {itinerary && !isLoading && parsedDays.length > 0 && (
        <Card className="shadow-lg bg-orange-50/30 border-orange-200/50">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <CardTitle className="text-2xl font-headline text-orange-600">Your Personalized Dubai Itinerary</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyToClipboard}
                className="border-orange-500 text-orange-600 hover:bg-orange-100 hover:text-orange-700 w-full sm:w-auto"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy Itinerary
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue={parsedDays[0]?.title}>
              {parsedDays.map((day, index) => (
                <AccordionItem value={day.title || `day-${index}`} key={index} className="border-b-orange-200/80 last:border-b-0">
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline text-sky-700 hover:bg-orange-100/50 rounded-md px-4 py-3 text-left">
                    <div className="flex items-center">
                      <CalendarDays className="w-5 h-5 mr-3 text-orange-500 flex-shrink-0" />
                      <span>{day.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-1 pb-4 px-4">
                    <div className="prose prose-sm sm:prose-base max-w-none text-foreground/80 whitespace-pre-line">
                      {day.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
      
      {itinerary && !isLoading && parsedDays.length === 0 && (
         <Card className="shadow-lg bg-orange-50/30 border-orange-200/50">
          <CardHeader>
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <CardTitle className="text-2xl font-headline text-orange-600">Your Personalized Dubai Itinerary</CardTitle>
                 <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyToClipboard}
                    className="border-orange-500 text-orange-600 hover:bg-orange-100 hover:text-orange-700 w-full sm:w-auto"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Itinerary
                  </Button>
              </div>
          </CardHeader>
          <CardContent>
             <div className="prose prose-sm sm:prose-base max-w-none text-foreground/80 whitespace-pre-line">
                {itinerary.itinerary}
              </div>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
