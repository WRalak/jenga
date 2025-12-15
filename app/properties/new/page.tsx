'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  Upload,
  MapPin,
  Home,
  DollarSign,
  Bed,
  Bath,
  Square,
  Car,
  Wifi,
  Trash2,
  Plus,
} from 'lucide-react';

// Dynamically import map component to avoid SSR issues
const LocationPicker = dynamic(() => import('../../components/map/LocationPicker'), {
  ssr: false,
});

export default function AddPropertyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    title: '',
    description: '',
    type: 'apartment',
    category: 'rent',
    
    // Step 2: Price & Details
    price: {
      amount: '',
      currency: 'USD',
      period: 'monthly',
    },
    specifications: {
      bedrooms: '',
      bathrooms: '',
      area: {
        value: '',
        unit: 'sqm',
      },
      yearBuilt: '',
      floors: '',
      parking: false,
      furnished: false,
    },
    
    // Step 3: Location
    location: {
      country: 'East Africa',
      region: '',
      city: '',
      district: '',
      address: '',
      coordinates: {
        lat: 0,
        lng: 0,
      },
      nearby: [],
    },
    
    // Step 4: Features & Media
    features: [],
    media: [],
    
    // Additional
    visibility: 'public',
  });
  const [newFeature, setNewFeature] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  // Check authentication
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (status === 'unauthenticated' || !session) {
    router.push('/auth/login');
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (name.includes('.')) {
      const [parent, child, subChild] = name.split('.');
      
      if (subChild) {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof typeof formData],
            [child]: {
              ...(prev[parent as keyof typeof formData] as any)[child],
              [subChild]: type === 'number' ? parseFloat(value) : value,
            },
          },
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof typeof formData],
            [child]: type === 'number' ? parseFloat(value) : value,
          },
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? parseFloat(value) : value,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof formData],
          [child]: checked,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: checked,
      }));
    }
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()],
      }));
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    const uploadedUrls = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'real_estate');

      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        uploadedUrls.push({
          url: data.secure_url,
          type: 'image',
          isPrimary: i === 0,
        });
      } catch (error) {
        console.error('Error uploading image:', error);
      }
    }

    setFormData(prev => ({
      ...prev,
      media: [...prev.media, ...uploadedUrls],
    }));
    setUploading(false);
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        coordinates: { lat, lng },
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Generate AI description if Google AI is available
      if (process.env.NEXT_PUBLIC_GOOGLE_AI_API_KEY && !formData.description) {
        const aiRes = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'generate_description',
            data: formData,
          }),
        });

        const aiData = await aiRes.json();
        if (aiData.success) {
          formData.description = aiData.data;
        }
      }

      // Submit property
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        router.push(`/properties/${data.data._id}`);
      } else {
        alert(data.error || 'Failed to create property');
      }
    } catch (error) {
      console.error('Error creating property:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Basic Information', icon: Home },
    { number: 2, title: 'Price & Details', icon: DollarSign },
    { number: 3, title: 'Location', icon: MapPin },
    { number: 4, title: 'Features & Media', icon: Upload },
  ];

  const StepIcon = steps[step - 1].icon;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div
                  className={`flex items-center justify-center h-10 w-10 rounded-full ${
                    step === stepItem.number
                      ? 'bg-primary text-white'
                      : step > stepItem.number
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step > stepItem.number ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    stepItem.number
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">Step {stepItem.number}</p>
                  <p className="text-xs text-gray-600">{stepItem.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-20 mx-4 ${
                    step > stepItem.number ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center mb-6">
              <StepIcon className="h-6 w-6 text-primary mr-2" />
              <h1 className="text-2xl font-bold">{steps[step - 1].title}</h1>
            </div>

            <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); setStep(step + 1); }}>
              {/* Step 1: Basic Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Property Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      placeholder="e.g., Luxury 3-Bedroom Apartment with City View"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Property Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    >
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="villa">Villa</option>
                      <option value="land">Land</option>
                      <option value="commercial">Commercial</option>
                      <option value="office">Office</option>
                      <option value="warehouse">Warehouse</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    >
                      <option value="rent">For Rent</option>
                      <option value="sale">For Sale</option>
                      <option value="lease">For Lease</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                      <span className="text-gray-500 text-sm ml-2">
                        (Leave empty for AI-generated description)
                      </span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Describe your property in detail..."
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Price & Details */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price Amount *
                      </label>
                      <input
                        type="number"
                        name="price.amount"
                        value={formData.price.amount}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Currency
                      </label>
                      <select
                        name="price.currency"
                        value={formData.price.currency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      >
                        <option value="USD">USD</option>
                        <option value="KES">KES</option>
                        <option value="TZS">TZS</option>
                        <option value="UGX">UGX</option>
                        <option value="RWF">RWF</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Period *
                      </label>
                      <select
                        name="price.period"
                        value={formData.price.period}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                        <option value="fixed">Fixed Price</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Bed className="inline h-4 w-4 mr-1" />
                        Bedrooms
                      </label>
                      <input
                        type="number"
                        name="specifications.bedrooms"
                        value={formData.specifications.bedrooms}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Bath className="inline h-4 w-4 mr-1" />
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        name="specifications.bathrooms"
                        value={formData.specifications.bathrooms}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Square className="inline h-4 w-4 mr-1" />
                        Area
                      </label>
                      <div className="flex">
                        <input
                          type="number"
                          name="specifications.area.value"
                          value={formData.specifications.area.value}
                          onChange={handleInputChange}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:border-primary"
                          placeholder="0"
                        />
                        <select
                          name="specifications.area.unit"
                          value={formData.specifications.area.unit}
                          onChange={handleInputChange}
                          className="px-2 py-2 border border-l-0 border-gray-300 rounded-r-lg focus:outline-none focus:border-primary"
                        >
                          <option value="sqm">sqm</option>
                          <option value="sqft">sqft</option>
                          <option value="acre">acre</option>
                          <option value="hectare">hectare</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Floors
                      </label>
                      <input
                        type="number"
                        name="specifications.floors"
                        value={formData.specifications.floors}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Year Built
                      </label>
                      <input
                        type="number"
                        name="specifications.yearBuilt"
                        value={formData.specifications.yearBuilt}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="2020"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="specifications.parking"
                        checked={formData.specifications.parking}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 text-primary rounded"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        <Car className="inline h-4 w-4 mr-1" />
                        Parking Available
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="specifications.furnished"
                        checked={formData.specifications.furnished}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 text-primary rounded"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        Furnished
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        name="location.country"
                        value={formData.location.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Region/State *
                      </label>
                      <input
                        type="text"
                        name="location.region"
                        value={formData.location.region}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="e.g., Nairobi Region"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City/Town *
                      </label>
                      <input
                        type="text"
                        name="location.city"
                        value={formData.location.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="e.g., Nairobi"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        District/Area
                      </label>
                      <input
                        type="text"
                        name="location.district"
                        value={formData.location.district}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="e.g., Westlands"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="location.address"
                      value={formData.location.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      placeholder="e.g., 123 Main Street"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Location on Map *
                    </label>
                    <div className="h-96 rounded-lg overflow-hidden border">
                      <LocationPicker
                        onLocationSelect={handleLocationSelect}
                        initialLocation={formData.location.coordinates}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Click on the map to set the exact property location
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Features & Media */}
              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Property Features
                    </label>
                    <div className="flex mb-4">
                      <input
                        type="text"
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:border-primary"
                        placeholder="e.g., Swimming Pool, Gym, Security"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                      />
                      <button
                        type="button"
                        onClick={handleAddFeature}
                        className="px-4 py-2 bg-primary text-white rounded-r-lg hover:bg-primary-dark"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.features.map((feature, index) => (
                        <span
                          key={index}
                          className="flex items-center space-x-1 px-3 py-1 bg-primary/10 text-primary rounded-full"
                        >
                          <span>{feature}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFeature(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Images & Videos *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">
                        Drag and drop images/videos here, or click to browse
                      </p>
                      <p className="text-sm text-gray-500 mb-4">
                        Upload up to 20 files. JPG, PNG, MP4 up to 10MB each.
                      </p>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="media-upload"
                      />
                      <label
                        htmlFor="media-upload"
                        className="inline-block px-6 py-2 bg-primary text-white rounded-lg cursor-pointer hover:bg-primary-dark"
                      >
                        {uploading ? 'Uploading...' : 'Choose Files'}
                      </label>
                    </div>

                    {/* Uploaded Media Preview */}
                    {formData.media.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-4">Uploaded Media</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {formData.media.map((media, index) => (
                            <div key={index} className="relative group">
                              <div className="h-40 rounded-lg overflow-hidden">
                                {media.type === 'image' ? (
                                  <img
                                    src={media.url}
                                    alt={`Property image ${index + 1}`}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <video className="h-full w-full object-cover">
                                    <source src={media.url} type="video/mp4" />
                                  </video>
                                )}
                              </div>
                              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormData(prev => ({
                                      ...prev,
                                      media: prev.media.filter((_, i) => i !== index),
                                    }));
                                  }}
                                  className="p-1 bg-red-500 text-white rounded-full"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <div className="mt-2">
                                <label className="flex items-center space-x-2">
                                  <input
                                    type="radio"
                                    name="primaryImage"
                                    checked={media.isPrimary}
                                    onChange={() => {
                                      setFormData(prev => ({
                                        ...prev,
                                        media: prev.media.map((m, i) => ({
                                          ...m,
                                          isPrimary: i === index,
                                        })),
                                      }));
                                    }}
                                    className="h-4 w-4 text-primary"
                                  />
                                  <span className="text-sm">Primary</span>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Visibility
                    </label>
                    <select
                      name="visibility"
                      value={formData.visibility}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    >
                      <option value="public">Public (Visible to everyone)</option>
                      <option value="private">Private (Only you can see)</option>
                      <option value="unlisted">Unlisted (Only with direct link)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Previous
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button
                    type="submit"
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50"
                  >
                    {loading ? 'Creating Property...' : 'Create Property'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* AI Assistance */}
          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              <Wifi className="inline h-5 w-5 mr-2" />
              AI-Powered Assistance
            </h3>
            <p className="text-blue-800 mb-4">
              Our AI can help you create compelling descriptions, suggest optimal pricing,
              and analyze your images for better visibility.
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={async () => {
                  const res = await fetch('/api/ai', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      action: 'predict_price',
                      data: formData,
                    }),
                  });
                  
                  const data = await res.json();
                  if (data.success) {
                    alert(`AI Price Suggestion: ${data.data}`);
                  }
                }}
                className="text-blue-700 hover:text-blue-900 text-sm"
              >
                Get AI Price Suggestion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}