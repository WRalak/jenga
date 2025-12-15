'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Heart,
  Eye,
  MessageSquare,
  Calendar,
  Settings,
  Bell,
  Search,
  Filter,
  Home,
  TrendingUp,
} from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [recentViews, setRecentViews] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }

    if (session) {
      fetchDashboardData();
    }
  }, [session, status, router]);

  const fetchDashboardData = async () => {
    try {
      const [userRes, favoritesRes, viewsRes, inquiriesRes] = await Promise.all([
        fetch(`/api/users/${session?.user?.id}`),
        fetch('/api/favorites'),
        fetch('/api/users/recent-views'),
        fetch('/api/inquiries'),
      ]);

      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData.data);
      }

      if (favoritesRes.ok) {
        const favoritesData = await favoritesRes.json();
        setFavorites(favoritesData.data);
      }

      if (viewsRes.ok) {
        const viewsData = await viewsRes.json();
        setRecentViews(viewsData.data);
      }

      if (inquiriesRes.ok) {
        const inquiriesData = await inquiriesRes.json();
        setInquiries(inquiriesData.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  if (status === 'loading' || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here&apos;s what&apos;s happening with your real estate journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Favorites</p>
              <p className="text-3xl font-bold">{favorites.length}</p>
            </div>
            <Heart className="h-10 w-10 text-red-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Recent Views</p>
              <p className="text-3xl font-bold">{recentViews.length}</p>
            </div>
            <Eye className="h-10 w-10 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Inquiries</p>
              <p className="text-3xl font-bold">{inquiries.length}</p>
            </div>
            <MessageSquare className="h-10 w-10 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Scheduled Tours</p>
              <p className="text-3xl font-bold">0</p>
            </div>
            <Calendar className="h-10 w-10 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Favorites Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Favorite Properties</h2>
              <Link
                href="/favorites"
                className="text-primary hover:text-primary-dark"
              >
                View all
              </Link>
            </div>

            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No favorite properties yet</p>
                <Link
                  href="/properties"
                  className="btn-primary inline-flex items-center"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Browse Properties
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {favorites.slice(0, 3).map((property) => (
                  <div
                    key={property._id}
                    className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="h-20 w-20 bg-gray-200 rounded-lg overflow-hidden">
                      {property.media?.[0] && (
                        <img
                          src={property.media[0].url}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{property.title}</h3>
                      <p className="text-sm text-gray-600">
                        {property.location.city}, {property.location.region}
                      </p>
                      <p className="text-primary font-semibold">
                        ${property.price.amount}/{property.price.period}
                      </p>
                    </div>
                    <Link
                      href={`/properties/${property._id}`}
                      className="text-primary hover:text-primary-dark"
                    >
                      View
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Inquiries */}
          <div className="bg-white rounded-xl shadow-md p-6 mt-6">
            <h2 className="text-xl font-semibold mb-6">Recent Inquiries</h2>
            {inquiries.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No inquiries yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.slice(0, 5).map((inquiry) => (
                  <div
                    key={inquiry._id}
                    className="border rounded-lg p-4 hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{inquiry.property?.title}</h3>
                        <p className="text-sm text-gray-600">{inquiry.message}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        inquiry.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : inquiry.status === 'responded'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {inquiry.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/properties/new"
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Home className="h-5 w-5 text-primary" />
                <span>Post a Property</span>
              </Link>
              <Link
                href="/search"
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Search className="h-5 w-5 text-primary" />
                <span>Find Properties</span>
              </Link>
              <Link
                href="/agents"
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Filter className="h-5 w-5 text-primary" />
                <span>Find Agents</span>
              </Link>
              <Link
                href="/dashboard/settings"
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Settings className="h-5 w-5 text-primary" />
                <span>Account Settings</span>
              </Link>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Notifications</h2>
              <Bell className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm">New properties match your criteria</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Home className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm">Price drop on saved property</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}