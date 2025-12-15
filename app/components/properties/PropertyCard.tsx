'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

interface PropertyCardProps {
  property: {
    _id: string;
    title: string;
    description: string;
    price: {
      amount: number;
      currency: string;
      period: string;
    };
    type: string;
    category: string;
    specifications: {
      bedrooms?: number;
      bathrooms?: number;
      area?: {
        value: number;
        unit: string;
      };
    };
    location: {
      city: string;
      region: string;
    };
    media: Array<{
      url: string;
      type: string;
      isPrimary: boolean;
    }>;
    views: number;
    favorites: number;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const primaryImage = property.media.find(m => m.isPrimary) || property.media[0];

  return (
    <Link href={`/properties/${property._id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {/* Image */}
        <div className="relative h-64 w-full">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={property.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="h-full w-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No image</span>
            </div>
          )}
          
          {/* Favorite button */}
          <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Heart className="h-5 w-5 text-gray-600" />
          </button>
          
          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              property.category === 'rent' 
                ? 'bg-blue-100 text-blue-800'
                : property.category === 'sale'
                ? 'bg-green-100 text-green-800'
                : 'bg-purple-100 text-purple-800'
            }`}>
              {property.category.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Price */}
          <div className="mb-2">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(property.price.amount, property.price.currency)}
            </span>
            <span className="text-gray-500 ml-1">/{property.price.period}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold mb-2 line-clamp-1">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">
              {property.location.city}, {property.location.region}
            </span>
          </div>

          {/* Specifications */}
          <div className="flex items-center justify-between border-t pt-3">
            {property.specifications.bedrooms && (
              <div className="flex items-center">
                <Bed className="h-4 w-4 text-gray-500 mr-1" />
                <span className="text-sm">{property.specifications.bedrooms}</span>
              </div>
            )}
            
            {property.specifications.bathrooms && (
              <div className="flex items-center">
                <Bath className="h-4 w-4 text-gray-500 mr-1" />
                <span className="text-sm">{property.specifications.bathrooms}</span>
              </div>
            )}
            
            {property.specifications.area && (
              <div className="flex items-center">
                <Square className="h-4 w-4 text-gray-500 mr-1" />
                <span className="text-sm">
                  {property.specifications.area.value}{property.specifications.area.unit}
                </span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
            <span>{property.views} views</span>
            <span>{property.favorites} favorites</span>
          </div>
        </div>
      </div>
    </Link>
  );
}