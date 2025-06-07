
"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { getDestinationById } from '@/constants'; 
import type { Destination, Review } from '@/types';
import ImageGallery from '@/components/destinations/image-gallery';
import RatingDisplay from '@/components/shared/rating-display';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Heart, ShoppingCart, Navigation, CalendarDays, Users, Tag, ArrowLeft } from 'lucide-react';
import { useWishlist } from '@/contexts/wishlist-context';
import { useCart } from '@/contexts/cart-context';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from "@/lib/utils";

const MapDisplay = dynamic(() => import('@/components/destinations/map-display'), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

function MapSkeleton() {
  return (
    <div className="my-6">
      <Skeleton className="h-8 w-1/4 mb-2" /> {/* Location title */}
      <Skeleton className="h-4 w-3/4 mb-4" /> {/* Address */}
      <Skeleton className="h-[400px] w-full rounded-lg shadow-md border" />
    </div>
  );
}

export default function DestinationDetailPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : '';
  const [destination, setDestination] = useState<Destination | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        const fetchedDestination = getDestinationById(id);
        setDestination(fetchedDestination || null);
        setIsLoading(false);
      }, 500);
    }
  }, [id]);

  if (isLoading) {
    return <DetailPageSkeleton />;
  }

  if (!destination) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-semibold mb-4">Destination Not Found</h1>
        <p className="text-muted-foreground mb-6">We couldn't find the destination you're looking for.</p>
        <Button asChild variant="outline">
          <Link href="/destinations">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Destinations
          </Link>
        </Button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(destination.id);
  const isAddedToCart = isInCart(destination.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(destination.id);
      toast({ title: `${destination.name} removed from wishlist.` });
    } else {
      addToWishlist(destination);
      toast({ title: `${destination.name} added to wishlist!` });
    }
  };

  const handleAddToCart = () => {
     if(!isAddedToCart) {
      addToCart(destination);
      toast({ title: `${destination.name} added to cart!` });
    } else {
       toast({ title: `${destination.name} is already in cart.`, variant: "default" });
    }
  };
  
  const handleBookNow = () => {
    if(!isAddedToCart){
      addToCart(destination);
    }
    // Toast message will be handled by Link navigation to /cart or if item already in cart by addToCart
  };


  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <Link href="/destinations" className="inline-flex items-center text-sm text-primary hover:underline mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to all destinations
      </Link>

      <ImageGallery images={destination.images} altText={destination.name} />

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between md:items-start">
            <div>
              <h1 className="text-4xl font-headline font-bold mb-2">{destination.name}</h1>
              <div className="flex items-center space-x-2 mb-2">
                <RatingDisplay rating={destination.rating} showText />
                <span className="text-sm text-muted-foreground">({destination.reviews.length} reviews)</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {destination.type.map(t => (
                  <Badge key={t} variant="secondary" className="capitalize">{t}</Badge>
                ))}
                 {destination.tags?.map(tag => (
                  <Badge key={tag} variant="outline" className="capitalize"><Tag className="w-3 h-3 mr-1"/>{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Button variant={isWishlisted ? "secondary" : "outline"} onClick={handleWishlistToggle} className="w-full">
              <Heart className={cn("mr-2 h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
            <Button onClick={handleAddToCart} disabled={isAddedToCart} className="w-full">
              <ShoppingCart className="mr-2 h-4 w-4" />
               {isAddedToCart ? 'In Cart' : 'Add to Cart'}
            </Button>
            <Button 
              asChild 
              variant="default" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
              onClick={handleBookNow}
            >
              <Link href="/cart">
                <Navigation className="mr-2 h-4 w-4" />
                Book Now
              </Link>
            </Button>
          </div>

          <Separator className="my-6" />

          <h2 className="text-2xl font-headline mb-3">About {destination.name}</h2>
          <p className="text-foreground/80 leading-relaxed whitespace-pre-line">{destination.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <h3 className="text-xl font-headline mb-2">Details</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex items-center"><CalendarDays className="w-4 h-4 mr-2 text-primary" /> Availability: {destination.availability}</li>
                 {destination.features && destination.features.length > 0 && (
                  <li className="flex items-start"><Users className="w-4 h-4 mr-2 mt-1 text-primary" /> Features: {destination.features.join(', ')}</li>
                )}
              </ul>
            </div>
           
          </div>
          
          <MapDisplay lat={destination.location.lat} lng={destination.location.lng} destinationName={destination.name} address={destination.location.address} />

          <Separator className="my-6" />
          
          <div>
            <h3 className="text-2xl font-headline mb-4">Reviews</h3>
            {destination.reviews.length > 0 ? (
              <div className="space-y-4">
                {destination.reviews.map((review: Review) => (
                  <Card key={review.id} className="bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-semibold">{review.user}</p>
                        <RatingDisplay rating={review.rating} size={14} />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{new Date(review.date).toLocaleDateString()}</p>
                      <p className="text-sm text-foreground/90">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No reviews yet for this destination.</p>
            )}
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

function DetailPageSkeleton() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-pulse">
      <Skeleton className="h-8 w-1/4 mb-4" /> {/* Back link */}
      
      {/* Image Gallery Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-[400px] w-full rounded-lg" />
        <div className="grid grid-cols-5 gap-2">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-md" />)}
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between md:items-start">
            <div>
              <Skeleton className="h-10 w-3/4 mb-2" /> {/* Title */}
              <Skeleton className="h-6 w-1/2 mb-2" /> {/* Rating */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Skeleton className="h-10 w-full rounded-md" />
            <Skeleton className="h-10 w-full rounded-md" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
          <Separator className="my-6" />
          <Skeleton className="h-8 w-1/3 mb-3" /> {/* About title */}
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6 mb-6" />
          
          <Skeleton className="h-8 w-1/4 mb-2" /> {/* Details title */}
          <Skeleton className="h-4 w-full mb-1" />
          <Skeleton className="h-4 w-full mb-6" />

          <MapSkeleton /> {/* Use the map skeleton here */}
          
          <Separator className="my-6" />
          <Skeleton className="h-8 w-1/3 mb-4" /> {/* Reviews title */}
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <Card key={i} className="bg-muted/30 p-4">
                <Skeleton className="h-5 w-1/4 mb-1" />
                <Skeleton className="h-3 w-1/5 mb-2" />
                <Skeleton className="h-4 w-full" />
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
