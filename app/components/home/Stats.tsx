'use client';

import { Users, Home, MapPin, Award } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '50,000+',
    label: 'Happy Customers',
    description: 'Satisfied clients across East Africa',
  },
  {
    icon: Home,
    value: '10,000+',
    label: 'Properties Listed',
    description: 'Verified properties ready for you',
  },
  {
    icon: MapPin,
    value: '100+',
    label: 'Cities Covered',
    description: 'Across 5 East African countries',
  },
  {
    icon: Award,
    value: '99%',
    label: 'Satisfaction Rate',
    description: 'Based on customer reviews',
  },
];

export default function Stats() {
  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="inline-flex p-4 rounded-full bg-white/10 mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-white/80">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}