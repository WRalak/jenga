import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../lib/mongodb';
import User from '../../lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;
    
    const filters: any = { 
      role: 'agent',
      isVerified: true,
      isSuspended: false,
    };
    
    // Apply filters
    if (searchParams.get('city')) {
      filters['location.city'] = searchParams.get('city');
    }
    
    if (searchParams.get('specialization')) {
      filters.specialization = searchParams.get('specialization');
    }
    
    if (searchParams.get('rating')) {
      filters['stats.rating'] = { $gte: parseFloat(searchParams.get('rating')!) };
    }
    
    if (searchParams.get('featured')) {
      filters.isFeatured = true;
    }
    
    if (searchParams.get('agentId')) {
      filters._id = searchParams.get('agentId');
    }
    
    // Sorting
    let sort: any = { createdAt: -1 };
    if (searchParams.get('sortBy') === 'rating') {
      sort = { 'stats.rating': -1 };
    } else if (searchParams.get('sortBy') === 'experience') {
      sort = { experience: -1 };
    }
    
    const agents = await User.find(filters)
      .select('-password')
      .sort(sort)
      .skip(skip)
      .limit(limit);
    
    const total = await User.countDocuments(filters);
    
    return NextResponse.json({
      success: true,
      data: agents,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}