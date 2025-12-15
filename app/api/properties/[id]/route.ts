import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongodb';
import Property from '../../../lib/models/Property';
import User from '../../../lib/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

interface Params {
  params: { id: string };
}

// GET single property
export async function GET(request: NextRequest, { params }: Params) {
  try {
    await connectToDatabase();
    
    const property = await Property.findById(params.id)
      .populate('owner', 'name email phone profileImage stats')
      .populate('agent', 'name email phone profileImage stats bio');
    
    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Increment view count
    await Property.findByIdAndUpdate(params.id, {
      $inc: { views: 1 },
    });

    // If property owner, increment their views
    if (property.owner && typeof property.owner === 'object' && '_id' in property.owner) {
      await User.findByIdAndUpdate(property.owner._id, {
        $inc: { 'stats.totalViews': 1 },
      });
    }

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

// PUT update property
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    
    const property = await Property.findById(params.id);
    
    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Check ownership
    const user = await User.findById(session.user.id);
    const isOwner = property.owner.toString() === session.user.id;
    const isAdmin = user?.role === 'admin';
    
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const body = await request.json();
    
    // Update property
    const updatedProperty = await Property.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updatedProperty,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE property
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    
    const property = await Property.findById(params.id);
    
    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Check ownership
    const user = await User.findById(session.user.id);
    const isOwner = property.owner.toString() === session.user.id;
    const isAdmin = user?.role === 'admin';
    
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Soft delete or hard delete based on preference
    await Property.findByIdAndUpdate(params.id, {
      status: 'expired',
      visibility: 'private',
    });

    // Decrement user property count
    await User.findByIdAndUpdate(property.owner, {
      $inc: { 'stats.totalProperties': -1 },
    });

    return NextResponse.json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}