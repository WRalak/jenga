import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../lib/mongodb';
import Inquiry from '../../lib/models/Inquiry';
import Property from '../../lib/models/Property';
import User from '../../lib/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    const { propertyId, message, type, preferredDate, preferredTime } = body;
    
    await connectToDatabase();
    
    // Get property details
    const property = await Property.findById(propertyId);
    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }
    
    // Create inquiry
    const inquiry = new Inquiry({
      propertyId,
      userId: session.user.id,
      agentId: property.agent,
      message,
      type,
      scheduledDate: type === 'viewing' && preferredDate ? new Date(preferredDate) : undefined,
      metadata: {
        preferredTime,
      },
    });
    
    await inquiry.save();
    
    // Update property inquiry count
    await Property.findByIdAndUpdate(propertyId, {
      $inc: { inquiries: 1 },
    });
    
    // Update user stats if they're an agent
    if (property.agent) {
      await User.findByIdAndUpdate(property.agent, {
        $inc: { 'stats.totalInquiries': 1 },
      });
    }
    
    // TODO: Send email notification to agent/owner
    
    return NextResponse.json({
      success: true,
      data: inquiry,
      message: 'Inquiry sent successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}