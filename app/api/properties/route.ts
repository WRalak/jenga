import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../lib/mongodb';
import Property from '../../lib/models/Property';
import User from '../../lib/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

// GET all properties
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;
    
    const filters: any = { status: 'active', visibility: 'public' };
    
    // Apply filters
    if (searchParams.get('type')) {
      filters.type = searchParams.get('type');
    }
    
    if (searchParams.get('category')) {
      filters.category = searchParams.get('category');
    }
    
    if (searchParams.get('minPrice')) {
      filters['price.amount'] = { $gte: parseFloat(searchParams.get('minPrice')!) };
    }
    
    if (searchParams.get('maxPrice')) {
      filters['price.amount'] = { ...filters['price.amount'], $lte: parseFloat(searchParams.get('maxPrice')!) };
    }
    
    if (searchParams.get('bedrooms')) {
      filters['specifications.bedrooms'] = parseInt(searchParams.get('bedrooms')!);
    }
    
    if (searchParams.get('city')) {
      filters['location.city'] = searchParams.get('city');
    }
    
    if (searchParams.get('q')) {
      filters.$text = { $search: searchParams.get('q')! };
    }
    
    const properties = await Property.find(filters)
      .populate('owner', 'name email phone profileImage')
      .populate('agent', 'name email phone profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Property.countDocuments(filters);
    
    return NextResponse.json({
      success: true,
      data: properties,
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

// POST create new property
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const user = await User.findById(session.user.id);
    
    if (!user || user.isSuspended) {
      return NextResponse.json(
        { success: false, error: 'User not found or suspended' },
        { status: 401 }
      );
    }
    
    // Check if user can post (has active subscription)
    if (user.role === 'agent' || user.role === 'landlord') {
      if (user.subscription.status !== 'active') {
        return NextResponse.json(
          { success: false, error: 'Subscription required to post properties' },
          { status: 403 }
        );
      }
    }
    
    const body = await request.json();
    
    await connectToDatabase();
    
    // Generate AI description if not provided
    if (!body.description && process.env.GOOGLE_AI_API_KEY) {
      // const aiDescription = await aiService.generatePropertyDescription(body);
      // body.aiDescription = aiDescription;
    }
    
    const property = new Property({
      ...body,
      owner: user._id,
      agent: user.role === 'agent' ? user._id : null,
      status: user.role === 'admin' ? 'active' : 'pending',
    });
    
    await property.save();
    
    // Update user stats
    await User.findByIdAndUpdate(user._id, {
      $inc: { 'stats.totalProperties': 1 },
    });
    
    return NextResponse.json({
      success: true,
      data: property,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}