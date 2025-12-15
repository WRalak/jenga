'use client';

import { useState } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (location) params.append('city', location);
    if (propertyType) params.append('type', propertyType);
    if (priceRange.min) params.append('minPrice', priceRange.min);
    if (priceRange.max) params.append('maxPrice', priceRange.max);
    
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl p-4 md:p-6">
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Location */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, area, or landmark"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          {/* Property Type */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Filter className="h-4 w-4 mr-1" />
              Property Type
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="land">Land</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Price Range ($)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Min Price"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keywords, features, or amenities..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="bg-primary text-white px-8 rounded-r-lg hover:bg-primary-dark flex items-center"
          >
            <Search className="h-5 w-5 mr-2" />
            Search
          </button>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => {
              setPropertyType('apartment');
              setPriceRange({ min: '', max: '1000' });
            }}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-full"
          >
            Apartments under $1,000
          </button>
          <button
            type="button"
            onClick={() => {
              setPropertyType('house');
              setPriceRange({ min: '200000', max: '500000' });
            }}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-full"
          >
            Houses for Sale
          </button>
          <button
            type="button"
            onClick={() => setLocation('Nairobi')}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-full"
          >
            Nairobi
          </button>
          <button
            type="button"
            onClick={() => setPropertyType('land')}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-full"
          >
            Land Plots
          </button>
        </div>
      </form>
    </div>
  );
}