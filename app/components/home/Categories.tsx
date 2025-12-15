'use client';

import { Home, Building, Warehouse, LandPlot, Hotel, Briefcase } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    icon: Home,
    name: 'Apartments',
    count: '2,500+',
    color: 'bg-blue-100 text-blue-600',
    href: '/properties?type=apartment',
  },
  {
    icon: Building,
    name: 'Houses',
    count: '1,800+',
    color: 'bg-green-100 text-green-600',
    href: '/properties?type=house',
  },
  {
    icon: Hotel,
    name: 'Villas',
    count: '500+',
    color: 'bg-purple-100 text-purple-600',
    href: '/properties?type=villa',
  },
  {
    icon: LandPlot,
    name: 'Land',
    count: '3,000+',
    color: 'bg-orange-100 text-orange-600',
    href: '/properties?type=land',
  },
  {
    icon: Briefcase,
    name: 'Commercial',
    count: '800+',
    color: 'bg-red-100 text-red-600',
    href: '/properties?type=commercial',
  },
  {
    icon: Warehouse,
    name: 'Industrial',
    count: '400+',
    color: 'bg-indigo-100 text-indigo-600',
    href: '/properties?type=warehouse',
  },
];

export default function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find exactly what you&apos;re looking for from our wide range of property categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group"
              >
                <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow border border-gray-100 group-hover:border-primary/20">
                  <div className={`inline-flex p-4 rounded-full ${category.color} mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                  <p className="text-gray-600 text-sm">{category.count} properties</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}