import { GoogleGenerativeAI } from '@google/generative-ai';

class AIService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generatePropertyDescription(propertyData: any) {
    const prompt = `Generate an engaging property description for a ${propertyData.type} in ${propertyData.location.city}, East Africa.
    Property details:
    - Type: ${propertyData.type}
    - Location: ${propertyData.location.city}, ${propertyData.location.country}
    - Price: ${propertyData.price.amount} ${propertyData.price.currency} per ${propertyData.price.period}
    - Bedrooms: ${propertyData.specifications.bedrooms}
    - Bathrooms: ${propertyData.specifications.bathrooms}
    - Area: ${propertyData.specifications.area.value} ${propertyData.specifications.area.unit}
    - Features: ${propertyData.features.join(', ')}
    
    Write a compelling description in Swahili and English that highlights unique features and attracts potential buyers/renters.`;
    
    const result = await this.model.generateContent(prompt);
    return result.response.text();
  }

  async analyzePropertyImages(images: string[]) {
    // This would use vision model for image analysis
    const prompt = `Analyze these property images and generate relevant tags and descriptions.`;
    
    // For demo, return mock tags
    return {
      tags: ['modern', 'spacious', 'luxury', 'city-view', 'secure'],
      description: 'Modern apartment with luxurious finishes and stunning city views',
    };
  }

  async predictPropertyPrice(propertyData: any) {
    const prompt = `Based on market data in ${propertyData.location.city}, East Africa, predict a fair market price for:
    - Type: ${propertyData.type}
    - Bedrooms: ${propertyData.specifications.bedrooms}
    - Bathrooms: ${propertyData.specifications.bathrooms}
    - Area: ${propertyData.specifications.area.value} sqm
    - Location: ${propertyData.location.district}
    - Features: ${propertyData.features.join(', ')}
    
    Provide price range in ${propertyData.price.currency}.`;
    
    const result = await this.model.generateContent(prompt);
    return result.response.text();
  }

  async matchPropertiesWithUser(userPreferences: any, properties: any[]) {
    const prompt = `Match properties with user preferences:
    User preferences: ${JSON.stringify(userPreferences)}
    Available properties: ${JSON.stringify(properties.map(p => ({ id: p._id, type: p.type, price: p.price, location: p.location.city })))}
    
    Rank properties by relevance score.`;
    
    const result = await this.model.generateContent(prompt);
    return JSON.parse(result.response.text());
  }

  async generateChatResponse(userMessage: string, context: any) {
    const prompt = `You are a real estate assistant in East Africa. Respond to user query about properties.
    User: ${userMessage}
    Context: ${JSON.stringify(context)}
    
    Provide helpful, accurate information about properties, prices, and locations in East Africa.`;
    
    const result = await this.model.generateContent(prompt);
    return result.response.text();
  }
}

export const aiService = new AIService();