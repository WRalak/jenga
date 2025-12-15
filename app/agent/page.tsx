'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  DollarSign,
  Users,
  TrendingUp,
  PlusCircle,
  Edit,
  Eye,
  MessageSquare,
  Calendar,
  ChartBar,
  CreditCard,
  FileText,
} from 'lucide-react';

export default function AgentDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [agent, setAgent] = useState<any>(null);
  const [properties, setProperties] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeProperties: 0,
    pendingProperties: 0,
    totalViews: 0,
    totalInquiries: 0,
    totalTours: 0,
    conversionRate: 0,
    monthlyEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }

    if (session && session.user?.role !== 'agent') {
      router.push('/dashboard');
    }

    if (session) {
      fetchAgentData();
    }
  }, [session, status, router]);

  const fetchAgentData = async () => {
    try {
      setLoading(true);
      const [agentRes, propertiesRes, statsRes] = await Promise.all([
        fetch(`/api/users/${session?.user?.id}`),
        fetch('/api/properties?my=true'),
        fetch('/api/agents/stats'),
      ]);

      if (agentRes.ok) {
        const agentData = await agentRes.json();
        setAgent(agentData.data);
      }

      if (propertiesRes.ok) {
        const propertiesData = await propertiesRes.json();
        setProperties(propertiesData.data);
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.data);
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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Agent Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage your properties, clients, and commissions
          </p>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link
            href="/properties/new"
            className="btn-primary flex items-center space-x-2"
          >
            <PlusCircle className="h-5 w-5" />
            <span>Add Property</span>
          </Link>
          <Link
            href="/agent/subscription"
            className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary/5 flex items-center space-x-2"
          >
            <CreditCard className="h-5 w-5" />
            <span>Upgrade Plan</span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Properties</p>
              <p className="text-3xl font-bold">{stats.totalProperties}</p>
            </div>
            <Home className="h-10 w-10 text-blue-500" />
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              {stats.activeProperties} active • {stats.pendingProperties} pending
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Monthly Earnings</p>
              <p className="text-3xl font-bold">${stats.monthlyEarnings.toLocaleString()}</p>
            </div>
            <DollarSign className="h-10 w-10 text-green-500" />
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">Estimated this month</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Inquiries</p>
              <p className="text-3xl font-bold">{stats.totalInquiries}</p>
            </div>
            <Users className="h-10 w-10 text-purple-500" />
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              {stats.conversionRate}% conversion rate
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Property Views</p>
              <p className="text-3xl font-bold">{stats.totalViews.toLocaleString()}</p>
            </div>
            <Eye className="h-10 w-10 text-orange-500" />
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">All-time views</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Properties Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Properties</h2>
              <Link
                href="/agent/properties"
                className="text-primary hover:text-primary-dark"
              >
                View all
              </Link>
            </div>

            {properties.length === 0 ? (
              <div className="text-center py-12">
                <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No properties listed yet</p>
                <Link href="/properties/new" className="btn-primary">
                  Add Your First Property
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {properties.slice(0, 5).map((property) => (
                  <div
                    key={property._id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-16 w-16 bg-gray-200 rounded-lg overflow-hidden">
                        {property.media?.[0] && (
                          <img
                            src={property.media[0].url}
                            alt={property.title}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{property.title}</h3>
                        <p className="text-sm text-gray-600">
                          {property.location.city}, {property.location.region}
                        </p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className={`px-2 py-1 rounded text-xs ${
                            property.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : property.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {property.status}
                          </span>
                          <span className="text-sm text-gray-600">
                            {property.views} views
                          </span>
                          <span className="text-sm text-gray-600">
                            {property.inquiries} inquiries
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Link
                        href={`/properties/${property._id}`}
                        className="p-2 text-primary hover:bg-primary/10 rounded"
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/properties/${property._id}/edit`}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-md p-6 mt-6">
            <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                <div className="flex-1">
                  <p className="font-medium">New inquiry received</p>
                  <p className="text-sm text-gray-600">For Luxury Villa in Nairobi</p>
                </div>
                <span className="text-sm text-gray-500">2 hours ago</span>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <Calendar className="h-5 w-5 text-green-500" />
                <div className="flex-1">
                  <p className="font-medium">Tour scheduled</p>
                  <p className="text-sm text-gray-600">Apartment viewing tomorrow</p>
                </div>
                <span className="text-sm text-gray-500">1 day ago</span>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <DollarSign className="h-5 w-5 text-purple-500" />
                <div className="flex-1">
                  <p className="font-medium">Commission received</p>
                  <p className="text-sm text-gray-600">$1,500 for property sale</p>
                </div>
                <span className="text-sm text-gray-500">3 days ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Response Rate</p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold">94%</p>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg. Response Time</p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold">1.2h</p>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Client Rating</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="h-5 w-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 font-bold">4.8</span>
                  </div>
                  <ChartBar className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Status */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Subscription</h2>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Current Plan</span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {agent?.subscription?.plan || 'Free'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {agent?.subscription?.status === 'active'
                  ? `Active until ${new Date(agent.subscription.expiresAt).toLocaleDateString()}`
                  : 'Subscription expired'}
              </p>
            </div>
            <Link
              href="/agent/subscription"
              className="w-full btn-primary text-center"
            >
              Manage Subscription
            </Link>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Documents</h2>
            <div className="space-y-3">
              {agent?.documents?.map((doc: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-xs text-gray-500">
                        Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    doc.verified
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {doc.verified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              ))}
              <Link
                href="/agent/documents"
                className="flex items-center justify-center space-x-2 border border-dashed border-gray-300 rounded-lg p-4 hover:bg-gray-50"
              >
                <PlusCircle className="h-5 w-5 text-gray-400" />
                <span>Upload New Document</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}