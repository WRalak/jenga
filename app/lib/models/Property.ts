import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly', 'fixed'],
      default: 'monthly',
    },
  },
  type: {
    type: String,
    enum: ['apartment', 'house', 'villa', 'land', 'commercial', 'office', 'warehouse'],
    required: true,
  },
  category: {
    type: String,
    enum: ['rent', 'sale', 'lease'],
    required: true,
  },
  features: [{
    type: String,
  }],
  specifications: {
    bedrooms: Number,
    bathrooms: Number,
    area: {
      value: Number,
      unit: {
        type: String,
        default: 'sqm',
      },
    },
    yearBuilt: Number,
    floors: Number,
    parking: Boolean,
    furnished: Boolean,
  },
  location: {
    country: {
      type: String,
      default: 'East Africa',
    },
    region: String,
    city: String,
    district: String,
    address: String,
    coordinates: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    nearby: [String],
  },
  media: [{
    url: String,
    type: {
      type: String,
      enum: ['image', 'video', 'virtual_tour'],
    },
    isPrimary: Boolean,
    caption: String,
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'sold', 'rented', 'expired', 'rejected'],
    default: 'pending',
  },
  visibility: {
    type: String,
    enum: ['public', 'private', 'unlisted'],
    default: 'public',
  },
  aiTags: [{
    tag: String,
    confidence: Number,
  }],
  aiDescription: String,
  views: {
    type: Number,
    default: 0,
  },
  favorites: {
    type: Number,
    default: 0,
  },
  inquiries: {
    type: Number,
    default: 0,
  },
  scheduledTours: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
  },
});

propertySchema.index({ title: 'text', description: 'text' });
propertySchema.index({ 'location.coordinates': '2dsphere' });
propertySchema.index({ status: 1, visibility: 1 });

export default mongoose.models.Property || mongoose.model('Property', propertySchema);