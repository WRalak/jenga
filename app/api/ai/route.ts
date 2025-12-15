import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '../../lib/ai/service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    let result;

    switch (action) {
      case 'generate_description':
        result = await aiService.generatePropertyDescription(data);
        break;

      case 'predict_price':
        result = await aiService.predictPropertyPrice(data);
        break;

      case 'match_properties':
        result = await aiService.matchPropertiesWithUser(data.preferences, data.properties);
        break;

      case 'chat':
        result = await aiService.generateChatResponse(data.message, data.context);
        break;

      case 'analyze_images':
        result = await aiService.analyzePropertyImages(data.images);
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
    });
  } catch (error: any) {
    console.error('AI Service error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}