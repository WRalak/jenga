import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../lib/mongodb';
import User from '../../lib/models/User';
import Property from '../../lib/models/Property';
import Payment from '../../lib/models/Payment';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

// GET admin stats
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const [
      totalUsers,
      totalProperties,
      pendingApprovals,
      activeAgents,
      suspendedAccounts,
      totalRevenue,
      recentPayments,
      recentUsers,
    ] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      User.countDocuments({ 
        $or: [
          { role: 'agent', isVerified: false },
          { role: 'landlord', isVerified: false }
        ]
      }),
      User.countDocuments({ role: 'agent', isVerified: true, isSuspended: false }),
      User.countDocuments({ isSuspended: true }),
      Payment.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      Payment.find({ status: 'completed' })
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('userId', 'name email'),
      User.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .select('name email role createdAt'),
    ]);

    const revenue = totalRevenue[0]?.total || 0;

    return NextResponse.json({
      success: true,
      data: {
        totalUsers,
        totalProperties,
        pendingApprovals,
        activeAgents,
        suspendedAccounts,
        totalRevenue: revenue,
        recentPayments,
        recentUsers,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST admin actions
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { action, userId, data } = body;

    await connectToDatabase();

    let result;

    switch (action) {
      case 'suspend':
        result = await User.findByIdAndUpdate(userId, {
          isSuspended: true,
        });
        break;

      case 'unsuspend':
        result = await User.findByIdAndUpdate(userId, {
          isSuspended: false,
        });
        break;

      case 'verify':
        result = await User.findByIdAndUpdate(userId, {
          isVerified: true,
        });
        break;

      case 'upgrade':
        result = await User.findByIdAndUpdate(userId, {
          'subscription.plan': data.plan,
          'subscription.expiresAt': data.expiresAt,
          'subscription.status': 'active',
        });
        break;

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      data: result,
      message: `User ${action}ed successfully`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}