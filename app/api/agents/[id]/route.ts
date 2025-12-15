import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongodb';
import User from '../../../lib/models/User';

interface Params {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    await connectToDatabase();
    
    const agent = await User.findById(params.id)
      .select('-password')
      .populate({
        path: 'properties',
        match: { status: 'active' },
        options: { limit: 10 },
      });
    
    if (!agent) {
      return NextResponse.json(
        { success: false, error: 'Agent not found' },
        { status: 404 }
      );
    }
    
    if (agent.role !== 'agent') {
      return NextResponse.json(
        { success: false, error: 'User is not an agent' },
        { status: 400 }
      );
    }
    
    // Increment profile views
    await User.findByIdAndUpdate(params.id, {
      $inc: { 'stats.profileViews': 1 },
    });
    
    return NextResponse.json({
      success: true,
      data: agent,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}