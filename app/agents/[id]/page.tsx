'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import {
  Star,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  Award,
  MessageSquare,
  CheckCircle,
  Home,
  Users,
} from 'lucide-react';
import PropertyCard from '../../components/properties/PropertyCard';

export default function AgentDetailPage() {
  const { id } = useParams();
  const [agent, setAgent] = useState<any>(null);
  const [properties, setProperties] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('properties');

  useEffect(() => {
    if (id) {
      fetchAgentData();
    }
  }, [id]);

  const fetchAgentData = async () => {
    try {
      setLoading(true);
      const [agentRes, propertiesRes, reviewsRes] = await Promise.all([
        fetch(`/api/agents/${id}`),
        fetch(`/api/properties?agentId=${id}`),
        fetch(`/api/reviews?agentId=${id}`),
      ]);

      if (agentRes.ok) {
        const agentData = await agentRes.json();
        setAgent(agentData.data);
      }

      if (propertiesRes.ok) {
        const propertiesData = await propertiesRes.json();
        setProperties(propertiesData.data);
      }

      if (reviewsRes.ok) {
        const reviewsData = await reviewsRes.json();
        setReviews(reviewsData.data);
      }
    } catch (error) {
      console.error('Error fetching agent data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Agent Not Found</h2>
          <p className="text-gray-600">The agent you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Agent Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Agent Image */}
            <img
              src={agent.profileImage || '/avatar-placeholder.png'}
              alt={agent.name}
              className="h-32 w-32 rounded-full border-4 border-white shadow-lg"
            />

            {/* Agent Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <h1 className="text-3xl font-bold">{agent.name}</h1>
                <CheckCircle className="h-6 w-6 text-green-300" />
              </div>
              <p className="text-xl opacity-90 mb-4">{agent.specialization || 'Real Estate Agent'}</p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-300">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(agent.rating || 0) ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2">
                    {agent.rating?.toFixed(1) || '0.0'} ({agent.reviews || 0} reviews)
                  </span>
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-1" />
                  <span>{agent.experience || '5+'} years experience</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>{agent.location?.city}, {agent.location?.country}</span>
                </div>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="flex flex-col space-y-3">
              <a
                href={`tel:${agent.phone}`}
                className="flex items-center justify-center space-x-2 bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                <Phone className="h-5 w-5" />
                <span>Call Now</span>
              </a>
              <a
                href={`mailto:${agent.email}`}
                className="flex items-center justify-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10"
              >
                <Mail className="h-5 w-5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Agent Details */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-md mb-6">
              <div className="border-b">
                <nav className="flex">
                  {['properties', 'about', 'reviews'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-4 px-6 text-center font-medium capitalize ${
                        activeTab === tab
                          ? 'border-b-2 border-primary text-primary'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab === 'properties' && (
                        <span className="flex items-center justify-center">
                          <Home className="h-4 w-4 mr-2" />
                          Properties
                          <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                            {properties.length}
                          </span>
                        </span>
                      )}
                      {tab === 'about' && (
                        <span className="flex items-center justify-center">
                          <Users className="h-4 w-4 mr-2" />
                          About
                        </span>
                      )}
                      {tab === 'reviews' && (
                        <span className="flex items-center justify-center">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Reviews
                          <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                            {reviews.length}
                          </span>
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'properties' && (
                  <div>
                    {properties.length === 0 ? (
                      <div className="text-center py-8">
                        <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No properties listed yet</p>
                      </div>
                    ) : (
                      // eslint-disable-next-line react/jsx-no-comment-textnodes
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        {properties.map((property: never) => (
                          <PropertyCard key={property._id} property={property} />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">About {agent.name}</h3>
                      <p className="text-gray-700 whitespace-pre-line">
                        {agent.bio || 'No bio provided.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {agent.totalProperties || 0}
                        </div>
                        <div className="text-sm text-gray-600">Properties Listed</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {agent.soldProperties || 0}
                        </div>
                        <div className="text-sm text-gray-600">Properties Sold</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {agent.experience || '5+'}
                        </div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {agent.responseRate || '95%'}
                        </div>
                        <div className="text-sm text-gray-600">Response Rate</div>
                      </div>
                    </div>

                    {/* Specializations */}
                    {agent.specializations && (
                      <div>
                        <h4 className="text-lg font-semibold mb-3">Areas of Expertise</h4>
                        <div className="flex flex-wrap gap-2">
                          {agent.specializations.map((spec: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    {reviews.length === 0 ? (
                      <div className="text-center py-8">
                        <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No reviews yet</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {reviews.map((review: any) => (
                          <div key={review._id} className="border-b pb-6 last:border-0">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={review.user?.profileImage || '/avatar-placeholder.png'}
                                  alt={review.user?.name}
                                  className="h-10 w-10 rounded-full"
                                />
                                <div>
                                  <h4 className="font-semibold">{review.user?.name}</h4>
                                  <div className="flex items-center">
                                    <div className="flex text-yellow-400">
                                      {[...Array(5)].map((_, i) => (
                                        <Star
                                          key={i}
                                          className={`h-3 w-3 ${i < review.rating ? 'fill-current' : ''}`}
                                        />
                                      ))}
                                    </div>
                                    <span className="text-sm text-gray-500 ml-2">
                                      {new Date(review.createdAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <h5 className="font-semibold mb-2">{review.title}</h5>
                            <p className="text-gray-700">{review.comment}</p>
                            
                            {review.response && (
                              <div className="mt-4 pl-4 border-l-2 border-primary">
                                <p className="text-sm font-semibold text-gray-600">Agent&apos;s Response:</p>
                                <p className="text-gray-700">{review.response}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Info */}
          <div>
            {/* Contact Card */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">Contact Agent</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <a href={`tel:${agent.phone}`} className="font-semibold hover:text-primary">
                      {agent.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <a href={`mailto:${agent.email}`} className="font-semibold hover:text-primary">
                      {agent.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Office Location</p>
                    <p className="font-semibold">
                      {agent.location?.address || agent.location?.city}, {agent.location?.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-gray-600">Working Hours</p>
                    <p className="font-semibold">Mon - Fri, 8AM - 6PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${agent.phone}`}
                  className="block text-center py-3 bg-primary text-white rounded-lg hover:bg-primary-dark"
                >
                  Call Now
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="block text-center py-3 border border-primary text-primary rounded-lg hover:bg-primary/5"
                >
                  Send Message
                </a>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Agent Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Properties Listed</span>
                  <span className="font-semibold">{agent.totalProperties || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Properties Sold</span>
                  <span className="font-semibold">{agent.soldProperties || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-semibold">95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Avg. Days on Market</span>
                  <span className="font-semibold">45 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Client Satisfaction</span>
                  <span className="font-semibold">98%</span>
                </div>
              </div>

              {/* Awards/Certifications */}
              {agent.certifications && (
                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Award className="h-4 w-4 mr-2" />
                    Certifications
                  </h4>
                  <div className="space-y-2">
                    {agent.certifications.map((cert: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}