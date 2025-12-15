'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Star, MapPin, Briefcase, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function AgentsPage() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    specialization: '',
    rating: '',
    experience: '',
    sortBy: 'rating',
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchAgents();
  }, [filters]);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams(filters);
      const res = await fetch(`/api/agents?${params}`);
      const data = await res.json();
      
      if (data.success) {
        setAgents(data.data);
      }
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Expert Real Estate Agents
          </h1>
          <p className="text-xl opacity-90">
            Connect with verified professionals who know the East African market best
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filter Agents
              </h2>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Agents
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name or specialization..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    />
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    City
                  </label>
                  <select
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">All Cities</option>
                    <option value="Nairobi">Nairobi</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Kampala">Kampala</option>
                    <option value="Dar es Salaam">Dar es Salaam</option>
                    <option value="Kigali">Kigali</option>
                  </select>
                </div>

                {/* Specialization */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Briefcase className="inline h-4 w-4 mr-1" />
                    Specialization
                  </label>
                  <select
                    value={filters.specialization}
                    onChange={(e) => handleFilterChange('specialization', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">All Specializations</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="land">Land & Plots</option>
                    <option value="luxury">Luxury Properties</option>
                  </select>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Star className="inline h-4 w-4 mr-1" />
                    Minimum Rating
                  </label>
                  <select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">Any Rating</option>
                    <option value="4">4+ Stars</option>
                    <option value="4.5">4.5+ Stars</option>
                    <option value="5">5 Stars</option>
                  </select>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience
                  </label>
                  <select
                    value={filters.experience}
                    onChange={(e) => handleFilterChange('experience', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">Any Experience</option>
                    <option value="1">1+ Years</option>
                    <option value="3">3+ Years</option>
                    <option value="5">5+ Years</option>
                    <option value="10">10+ Years</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Agents List */}
          <div className="lg:w-3/4">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Real Estate Agents</h2>
                  <p className="text-gray-600">
                    {agents.length} agents found
                  </p>
                </div>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="properties">Most Properties</option>
                  <option value="reviews">Most Reviews</option>
                </select>
              </div>
            </div>

            {/* Agents Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="h-20 w-20 bg-gray-300 rounded-full"></div>
                      <div className="space-y-2 flex-1">
                        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : agents.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow-md">
                <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Agents Found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                <button
                  onClick={() => setFilters({
                    city: '',
                    specialization: '',
                    rating: '',
                    experience: '',
                    sortBy: 'rating',
                  })}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {agents.map((agent: {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  phone: any;
                  _id: string;
                  profileImage?: string;
                  name: string;
                  specialization?: string;
                  rating?: number;
                  reviews?: number;
                  totalProperties?: number;
                  location?: { city?: string };
                  bio?: string;
                }) => (
                  <div key={agent._id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start space-x-4">
                      <img
                        src={agent.profileImage || '/avatar-placeholder.png'}
                        alt={agent.name}
                        className="h-20 w-20 rounded-full object-cover border-2 border-primary"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-lg">{agent.name}</h3>
                            <p className="text-gray-600">{agent.specialization || 'Real Estate Agent'}</p>
                            <div className="flex items-center mt-1">
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${i < Math.floor(agent.rating || 0) ? 'fill-current' : ''}`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-600 ml-2">
                                {agent.rating?.toFixed(1) || '0.0'} ({agent.reviews || 0} reviews)
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="text-sm text-green-600 ml-1">Verified</span>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Properties:</span>
                            <span className="font-semibold ml-2">{agent.totalProperties || 0}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Experience:</span>
                            <span className="font-semibold ml-2">5+ years</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Location:</span>
                            <span className="font-semibold ml-2">{agent.location?.city || 'Nairobi'}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Response Time:</span>
                            <span className="font-semibold ml-2">&lt; 2 hours</span>
                          </div>
                        </div>

                        {agent.bio && (
                          <p className="mt-4 text-gray-600 text-sm line-clamp-2">{agent.bio}</p>
                        )}

                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <Link
                            href={`/agents/${agent._id}`}
                            className="text-center py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark"
                          >
                            View Profile
                          </Link>
                          <a
                            href={`tel:${agent.phone}`}
                            className="text-center py-2 text-sm border border-primary text-primary rounded-lg hover:bg-primary/5"
                          >
                            Contact Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}