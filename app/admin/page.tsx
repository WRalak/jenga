'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Home,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    pendingApprovals: 0,
    totalRevenue: 0,
    activeAgents: 0,
    suspendedAccounts: 0,
  });
  const [pendingRequests, setPendingRequests] = useState([]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
    
    if (session && session.user?.role !== 'admin') {
      router.push('/dashboard');
    }

    // Fetch admin data
    fetchAdminData();
  }, [session, status, router]);

  const fetchAdminData = async () => {
    try {
      const [statsRes, requestsRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/pending-requests'),
      ]);
      
      const statsData = await statsRes.json();
      const requestsData = await requestsRes.json();
      
      if (statsData.success) setStats(statsData.data);
      if (requestsData.success) setPendingRequests(requestsData.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    }
  };

  const handleApprove = async (userId: string) => {
    try {
      const res = await fetch(`/api/admin/approve/${userId}`, {
        method: 'POST',
      });
      
      if (res.ok) {
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error approving user:', error);
    }
  };

  const handleReject = async (userId: string) => {
    try {
      const res = await fetch(`/api/admin/reject/${userId}`, {
        method: 'POST',
      });
      
      if (res.ok) {
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error rejecting user:', error);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Users</p>
              <p className="text-3xl font-bold">{stats.totalUsers}</p>
            </div>
            <Users className="h-10 w-10 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Properties</p>
              <p className="text-3xl font-bold">{stats.totalProperties}</p>
            </div>
            <Home className="h-10 w-10 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Pending Approvals</p>
              <p className="text-3xl font-bold">{stats.pendingApprovals}</p>
            </div>
            <AlertCircle className="h-10 w-10 text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Revenue</p>
              <p className="text-3xl font-bold">${stats.totalRevenue}</p>
            </div>
            <DollarSign className="h-10 w-10 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Pending Agent/Landlord Approvals</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Name</th>
                <th className="text-left py-3">Email</th>
                <th className="text-left py-3">Role</th>
                <th className="text-left py-3">Documents</th>
                <th className="text-left py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingRequests.map((request: any) => (
                <tr key={request._id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{request.name}</td>
                  <td className="py-3">{request.email}</td>
                  <td className="py-3">
                    <span className="capitalize px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                      {request.role}
                    </span>
                  </td>
                  <td className="py-3">
                    {request.documents?.length > 0 ? (
                      <span className="text-green-600">Verified</span>
                    ) : (
                      <span className="text-red-600">Missing</span>
                    )}
                  </td>
                  <td className="py-3">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleApprove(request._id)}
                        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 flex items-center space-x-1"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => handleReject(request._id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 flex items-center space-x-1"
                      >
                        <XCircle className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenue Chart & Recent Activities would go here */}
    </div>
  );
}