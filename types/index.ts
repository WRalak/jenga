export interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: 'user' | 'agent' | 'landlord' | 'admin';
    profileImage?: string;
    bio?: string;
    isVerified: boolean;
    isSuspended: boolean;
    subscription: {
      plan: 'free' | 'basic' | 'premium' | 'enterprise';
      expiresAt?: Date;
      paymentMethod?: string;
      status: 'active' | 'expired' | 'cancelled';
    };
    location: {
      country: string;
      city?: string;
      address?: string;
      coordinates?: {
        lat: number;
        lng: number;
      };
    };
    documents: Array<{
      name: string;
      url: string;
      verified: boolean;
      uploadedAt: Date;
    }>;
    stats: {
      totalProperties: number;
      totalViews: number;
      totalContacts: number;
      rating: number;
      reviews: number;
    };
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface Property {
    _id: string;
    title: string;
    description: string;
    price: {
      amount: number;
      currency: string;
      period: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'fixed';
    };
    type: 'apartment' | 'house' | 'villa' | 'land' | 'commercial' | 'office' | 'warehouse';
    category: 'rent' | 'sale' | 'lease';
    features: string[];
    specifications: {
      bedrooms?: number;
      bathrooms?: number;
      area: {
        value: number;
        unit: string;
      };
      yearBuilt?: number;
      floors?: number;
      parking?: boolean;
      furnished?: boolean;
    };
    location: {
      country: string;
      region: string;
      city: string;
      district: string;
      address: string;
      coordinates: {
        lat: number;
        lng: number;
      };
      nearby: string[];
    };
    media: Array<{
      url: string;
      type: 'image' | 'video' | 'virtual_tour';
      isPrimary: boolean;
      caption?: string;
    }>;
    owner: User | string;
    agent?: User | string;
    status: 'pending' | 'active' | 'sold' | 'rented' | 'expired' | 'rejected';
    visibility: 'public' | 'private' | 'unlisted';
    aiTags?: Array<{
      tag: string;
      confidence: number;
    }>;
    aiDescription?: string;
    views: number;
    favorites: number;
    inquiries: number;
    scheduledTours: number;
    createdAt: Date;
    updatedAt: Date;
    expiresAt?: Date;
  }
  
  export interface Payment {
    _id: string;
    userId: string | User;
    amount: number;
    currency: string;
    method: 'stripe' | 'paypal' | 'mpesa' | 'bank_transfer';
    status: 'pending' | 'completed' | 'failed' | 'refunded';
    type: 'subscription' | 'property_posting' | 'featured_listing';
    description: string;
    transactionId?: string;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface Inquiry {
    _id: string;
    propertyId: string | Property;
    userId: string | User;
    agentId?: string | User;
    message: string;
    type: 'general' | 'viewing' | 'negotiation' | 'document_request';
    status: 'pending' | 'responded' | 'closed' | 'archived';
    response?: string;
    scheduledDate?: Date;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface Review {
    _id: string;
    propertyId?: string | Property;
    agentId?: string | User;
    userId: string | User;
    rating: number;
    title: string;
    comment: string;
    response?: string;
    images?: string[];
    isVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface Notification {
    _id: string;
    userId: string | User;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error' | 'payment' | 'inquiry';
    read: boolean;
    actionUrl?: string;
    metadata?: Record<string, any>;
    createdAt: Date;
  }