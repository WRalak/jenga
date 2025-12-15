'use client';

import { useState, useEffect } from 'react';
import PropertyCard from '../components/properties/PropertyCard';
import SearchFilters from '../components/search/SearchFilters';
import MapView from '../components/map/MapView';
import { Filter, Grid, List, Map } from 'lucide-react';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'grid' | 'list' | 'map'>('grid');
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    city: '',
    sortBy: 'newest',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 1,
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, [filters, pagination.page]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value.toString());
      });
      params.append('page', pagination.page.toString());
      params.append('limit', pagination.limit.toString());

      const res = await fetch(`/api/properties?${params}`);
      const data = await res.json();

      if (data.success) {
        setProperties(data.data);
        setPagination(data.pagination);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Dream Property
          </h1>
          <p className="text-xl opacity-90">
            Discover thousands of properties for rent, sale, and lease across East Africa
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow"
          >
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <SearchFilters filters={filters} onChange={handleFilterChange} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* View Controls */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-600">
                    Showing <span className="font-semibold">{properties.length}</span> of{' '}
                    <span className="font-semibold">{pagination.total}</span> properties
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-2 rounded ${view === 'grid' ? 'bg-primary text-white' : 'bg-gray-100'}`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-2 rounded ${view === 'list' ? 'bg-primary text-white' : 'bg-gray-100'}`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setView('map')}
                    className={`p-2 rounded ${view === 'map' ? 'bg-primary text-white' : 'bg-gray-100'}`}
                  >
                    <Map className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Properties */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-md animate-pulse">
                    <div className="h-64 bg-gray-300 rounded-t-xl"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : view === 'map' ? (
              <div className="h-[600px] rounded-xl overflow-hidden">
                <MapView properties={properties} />
              </div>
            ) : view === 'list' ? (
              <div className="space-y-6">
                {properties.map((property) => (
                  <div key={property._id} className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 h-64 md:h-auto">
                        <img
                          src={property.media?.[0]?.url || '/placeholder.jpg'}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold mb-2">{property.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-2">
                              {property.description}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              ${property.price.amount}
                            </p>
                            <p className="text-gray-500">per {property.price.period}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 mt-4">
                          {property.specifications.bedrooms && (
                            <div className="flex items-center">
                              <span className="font-semibold mr-1">
                                {property.specifications.bedrooms}
                              </span>
                              <span className="text-gray-600">Beds</span>
                            </div>
                          )}
                          {property.specifications.bathrooms && (
                            <div className="flex items-center">
                              <span className="font-semibold mr-1">
                                {property.specifications.bathrooms}
                              </span>
                              <span className="text-gray-600">Baths</span>
                            </div>
                          )}
                          {property.specifications.area && (
                            <div className="flex items-center">
                              <span className="font-semibold mr-1">
                                {property.specifications.area.value}
                              </span>
                              <span className="text-gray-600">{property.specifications.area.unit}</span>
                            </div>
                          )}
                        </div>
                        <div className="mt-6 flex justify-between items-center">
                          <div>
                            <p className="text-gray-600">
                              <span className="font-semibold">{property.location.city}</span>,{' '}
                              {property.location.region}
                            </p>
                          </div>
                          <a
                            href={`/properties/${property._id}`}
                            className="btn-primary"
                          >
                            View Details
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="mt-8 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                    let pageNum;
                    if (pagination.pages <= 5) {
                      pageNum = i + 1;
                    } else if (pagination.page <= 3) {
                      pageNum = i + 1;
                    } else if (pagination.page >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      pageNum = pagination.page - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`px-4 py-2 border rounded ${
                          pagination.page === pageNum
                            ? 'bg-primary text-white border-primary'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                  >
                    Next
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}