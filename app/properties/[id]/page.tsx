/* eslint-disable react/jsx-no-comment-textnodes */
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Car,
  Wifi,
  Users,
  Calendar,
  Phone,
  Mail,
  Heart,
  Share2,
  AlertCircle,
  Eye,
} from 'lucide-react';
import PropertyMap from '../../components/map/PropertyMap';
import InquiryForm from '../../components/properties/InquiryForm';
import PropertyGallery from '../../components/properties/PropertyGallery';

export default function PropertyDetailPage() {
  const { id } = useParams();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProperty();
    }
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/properties/${id}`);
      const data = await res.json();

      if (data.success) {
        setProperty(data.data);
      } else {
        setError(data.error);
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    try {
      const res = await fetch('/api/favorites', {
        method: isFavorite ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: id }),
      });

      if (res.ok) {
        setIsFavorite(!isFavorite);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Property Not Found</h2>
          <p className="text-gray-600 mb-6">
            {error || 'The property you are looking for does not exist.'}
          </p>
          <Link href="/properties" className="btn-primary">
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Gallery */}
      <PropertyGallery media={property.media} />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      property.category === 'rent'
                        ? 'bg-blue-100 text-blue-800'
                        : property.category === 'sale'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {property.category.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      property.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : property.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {property.status.toUpperCase()}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-1" />
                    <span>
                      {property.location.address}, {property.location.city},{' '}
                      {property.location.region}, {property.location.country}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleFavorite}
                    className={`p-3 rounded-full border ${
                      isFavorite
                        ? 'bg-red-50 border-red-200 text-red-500'
                        : 'bg-gray-50 border-gray-200 text-gray-500'
                    }`}
                  >
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-3 rounded-full border bg-gray-50 border-gray-200 text-gray-500">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6 p-4 bg-primary/5 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">
                      ${property.price.amount.toLocaleString()}
                    </p>
                    <p className="text-gray-600">
                      {property.price.period === 'fixed'
                        ? 'Fixed Price'
                        : `Per ${property.price.period}`}
                    </p>
                  </div>
                  <button className="btn-primary">
                    Schedule Tour
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b mb-6">
                <nav className="flex space-x-8">
                  {['overview', 'features', 'location', 'contact'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-3 px-1 border-b-2 font-medium capitalize ${
                        activeTab === tab
                          ? 'border-primary text-primary'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="mb-8">
                {activeTab === 'overview' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Property Description</h2>
                    <p className="text-gray-700 whitespace-pre-line mb-6">
                      {property.description}
                    </p>
                    
                    {property.aiDescription && (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-2">AI-Powered Insights</h3>
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                          <p className="text-gray-700">{property.aiDescription}</p>
                        </div>
                      </div>
                    )}

                    {/* Specifications */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {property.specifications.bedrooms && (
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <Bed className="h-6 w-6 text-primary mb-2" />
                          <p className="text-sm text-gray-600">Bedrooms</p>
                          <p className="text-xl font-semibold">
                            {property.specifications.bedrooms}
                          </p>
                        </div>
                      )}
                      {property.specifications.bathrooms && (
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <Bath className="h-6 w-6 text-primary mb-2" />
                          <p className="text-sm text-gray-600">Bathrooms</p>
                          <p className="text-xl font-semibold">
                            {property.specifications.bathrooms}
                          </p>
                        </div>
                      )}
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <Square className="h-6 w-6 text-primary mb-2" />
                        <p className="text-sm text-gray-600">Area</p>
                        <p className="text-xl font-semibold">
                          {property.specifications.area.value} {property.specifications.area.unit}
                        </p>
                      </div>
                      {property.specifications.parking && (
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <Car className="h-6 w-6 text-primary mb-2" />
                          <p className="text-sm text-gray-600">Parking</p>
                          <p className="text-xl font-semibold">Available</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'features' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Features & Amenities</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {property.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-primary rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {property.aiTags && (
                      <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-2">AI-Detected Features</h3>
                        // eslint-disable-next-line react/jsx-no-comment-textnodes
                        <div className="flex flex-wrap gap-2">
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          {property.aiTags.map((tag: never, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                            >
                              {typeof tag === 'string' ? tag : tag.tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'location' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Location & Neighborhood</h2>
                    <div className="h-96 rounded-lg overflow-hidden mb-4">
                      <PropertyMap
                        coordinates={property.location.coordinates}
                        address={property.location.address}
                      />
                    </div>
                    
                    {property.location.nearby && property.location.nearby.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Nearby Amenities</h3>
                        <ul className="space-y-2">
                          {property.location.nearby.map((amenity: string, index: number) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className="h-2 w-2 bg-primary rounded-full"></div>
                              <span>{amenity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'contact' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                    {property.owner && typeof property.owner === 'object' && (
                      <div className="bg-gray-50 rounded-lg p-6">
                        <div className="flex items-center space-x-4 mb-6">
                          <img
                            src={property.owner.profileImage || '/avatar-placeholder.png'}
                            alt={property.owner.name}
                            className="h-16 w-16 rounded-full"
                          />
                          <div>
                            <h3 className="text-xl font-semibold">{property.owner.name}</h3>
                            <p className="text-gray-600">
                              {property.owner.role === 'agent' ? 'Real Estate Agent' : 'Property Owner'}
                            </p>
                            {property.owner.stats && (
                              <p className="text-sm text-gray-500">
                                {property.owner.stats.totalProperties} properties listed
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <a
                            href={`tel:${property.owner.phone}`}
                            className="flex items-center space-x-3 p-3 bg-white rounded-lg border hover:bg-gray-50"
                          >
                            <Phone className="h-5 w-5 text-primary" />
                            <span>{property.owner.phone}</span>
                          </a>
                          <a
                            href={`mailto:${property.owner.email}`}
                            className="flex items-center space-x-3 p-3 bg-white rounded-lg border hover:bg-gray-50"
                          >
                            <Mail className="h-5 w-5 text-primary" />
                            <span>{property.owner.email}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <Eye className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{property.views}</p>
                    <p className="text-sm text-gray-600">Views</p>
                  </div>
                  <div className="text-center">
                    <Heart className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{property.favorites}</p>
                    <p className="text-sm text-gray-600">Favorites</p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{property.scheduledTours}</p>
                    <p className="text-sm text-gray-600">Tours Scheduled</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{property.inquiries}</p>
                    <p className="text-sm text-gray-600">Inquiries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Inquiry & Agent */}
          <div>
            {/* Inquiry Form */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 sticky top-6">
              <h2 className="text-xl font-bold mb-4">Make an Inquiry</h2>
              <InquiryForm propertyId={id as string} />
            </div>

            {/* Agent/Owner Card */}
            {property.agent && typeof property.agent === 'object' && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Contact Agent</h2>
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={property.agent.profileImage || '/avatar-placeholder.png'}
                    alt={property.agent.name}
                    className="h-16 w-16 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold">{property.agent.name}</h3>
                    <p className="text-gray-600 text-sm">Licensed Real Estate Agent</p>
                    <div className="flex items-center mt-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="h-4 w-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        ({property.agent.stats?.reviews || 0} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                {property.agent.bio && (
                  <p className="text-gray-600 text-sm mb-4">{property.agent.bio}</p>
                )}
                <div className="space-y-3">
                  <a
                    href={`tel:${property.agent.phone}`}
                    className="flex items-center justify-center space-x-2 btn-primary"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Agent</span>
                  </a>
                  <Link
                    href={`/agents/${property.agent._id}`}
                    className="flex items-center justify-center space-x-2 border border-primary text-primary px-4 py-2 rounded-lg hover:bg-primary/5"
                  >
                    <span>View Profile</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}