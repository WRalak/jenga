'use client';

import { useEffect, useState } from 'react';
import { Star, CheckCircle, MessageSquare, Phone } from 'lucide-react';
import Link from 'next/link';

export default function FeaturedAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedAgents();
  }, []);

  const fetchFeaturedAgents = async () => {
    try {
      const res = await fetch('/api/agents?featured=true&limit=4');
      const data = await res.json();
      if (data.success) {
        setAgents(data.data);
      }
    } catch (error) {
      console.error('Error fetching featured agents:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Top Real Estate Agents</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Connect with our verified and experienced real estate professionals across East Africa
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-gray-300 rounded-full"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : agents.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No featured agents available</p>
          </div>
        ) : (
          // eslint-disable-next-line react/jsx-no-comment-textnodes
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((agent: {
              _id: string;
              name: string;
              profileImage?: string;
              rating?: number;
              reviews?: number;
              totalProperties?: number;
              location?: { city?: string };
              phone?: string;
              // add more properties as needed
            }) => (
              <div key={agent._id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={agent.profileImage || '/avatar-placeholder.png'}
                    alt={agent.name}
                    className="h-16 w-16 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h3 className="font-bold text-lg">{agent.name}</h3>
                    <p className="text-gray-600 text-sm">Real Estate Agent</p>
                    <div className="flex items-center mt-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < Math.floor(agent.rating || 0) ? 'fill-current' : ''}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-1">
                        ({agent.reviews || 0})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Properties</span>
                    <span className="font-semibold">{agent.totalProperties || 0}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-semibold">5+ years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Location</span>
                    <span className="font-semibold">{agent.location?.city || 'Nairobi'}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">Verified</span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  <Link
                    href={`/agents/${agent._id}`}
                    className="text-center py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark"
                  >
                    View Profile
                  </Link>
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center space-x-1 py-2 text-sm border border-primary text-primary rounded-lg hover:bg-primary/5"
                  >
                    <Phone className="h-3 w-3" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/agents"
            className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark"
          >
            <span>Browse All Agents</span>
            <MessageSquare className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}