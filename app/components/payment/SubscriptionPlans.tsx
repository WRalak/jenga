'use client';

import { Check, X, Star } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 19.99,
    period: 'month',
    description: 'For individual landlords',
    features: [
      '5 property listings',
      'Basic analytics',
      'Email support',
      'Standard visibility',
    ],
    limitations: [
      'No AI features',
      'Limited media uploads',
      'No featured listings',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: 49.99,
    period: 'month',
    description: 'For real estate agents',
    features: [
      'Unlimited property listings',
      'Advanced analytics',
      'Priority support',
      'AI-powered descriptions',
      'Featured listings',
      'Virtual tours',
      'Document management',
    ],
    limitations: [],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 199.99,
    period: 'month',
    description: 'For agencies & companies',
    features: [
      'Everything in Professional',
      'Multi-user accounts',
      'Custom branding',
      'API access',
      'Dedicated account manager',
      'Custom reports',
      'Training sessions',
    ],
    limitations: [],
    popular: false,
  },
];

export default function SubscriptionPlans() {
  const handleSubscribe = (planName: string) => {
    // Implement payment logic here
    console.log(`Subscribing to ${planName} plan`);
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select the perfect plan for your real estate needs. All plans include our core features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl shadow-lg overflow-hidden ${
                plan.popular ? 'ring-2 ring-primary transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-primary text-white text-center py-2">
                  <div className="flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1" />
                    <span className="font-semibold">MOST POPULAR</span>
                  </div>
                </div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-500">/{plan.period}</span>
                </div>

                <div className="space-y-4 mb-8">
                  <h4 className="font-semibold">Features included:</h4>
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Check className="h-5 w-5 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations.length > 0 && (
                    <>
                      <h4 className="font-semibold text-gray-500">Not included:</h4>
                      {plan.limitations.map((limitation) => (
                        <div key={limitation} className="flex items-center space-x-2 text-gray-500">
                          <X className="h-5 w-5" />
                          <span>{limitation}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>

                <button
                  onClick={() => handleSubscribe(plan.name)}
                  className={`w-full py-3 rounded-lg font-semibold ${
                    plan.popular
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'border border-primary text-primary hover:bg-primary/5'
                  }`}
                >
                  {plan.popular ? 'Get Started' : 'Choose Plan'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}