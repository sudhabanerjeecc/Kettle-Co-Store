import React from 'react';
import { RotateCcw, ShieldCheck, Truck } from 'lucide-react';

interface SpecsAndBadgesProps {
  isLoading: boolean;
}

export const SpecsAndBadges: React.FC<SpecsAndBadgesProps> = ({ isLoading }) => {
  const specs = [
    { name: 'Capacity', value: '1.0 Litres (liquid capacity)' },
    { name: 'Spout Profile', value: 'Optimized gooseneck for precision flow' },
    { name: 'Materials', value: 'Premium 304 Stainless Steel, Solid Oak wood handle' },
    { name: 'Heat Compatibility', value: 'Electric, Induction, Gas, Halogen' },
    { name: 'Dry Weight', value: '780g (when empty)' },
    { name: 'Base Diameter', value: '135mm (induction compatible footprint)' },
  ];

  const badges = [
    {
      icon: RotateCcw,
      title: 'Free Returns',
      desc: 'Complimentary 30-day return window, no questions asked.',
    },
    {
      icon: ShieldCheck,
      title: '2-Yr Warranty',
      desc: 'Precision engineered & covered for 24 months of daily rituals.',
    },
    {
      icon: Truck,
      title: 'Ships within 24h',
      desc: 'Complimentary dispatch with carbon-neutral courier partners.',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col gap-10 w-full mt-6" aria-busy="true" aria-label="Loading specifications">
        {/* Badges Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4 p-5 rounded-md bg-cream-dark/20 border border-espresso/5 animate-pulse">
              <div className="h-10 w-10 rounded bg-cream-dark/40 shrink-0" />
              <div className="flex-1 flex flex-col gap-2">
                <div className="h-4 w-24 rounded bg-cream-dark/40" />
                <div className="h-3 w-full rounded bg-cream-dark/40" />
                <div className="h-3 w-5/6 rounded bg-cream-dark/40" />
              </div>
            </div>
          ))}
        </div>

        {/* Table Skeleton */}
        <div className="flex flex-col gap-4">
          <div className="h-6 w-48 rounded bg-cream-dark/40 animate-pulse mb-2" />
          <div className="border border-espresso/10 rounded-md overflow-hidden bg-cream-dark/10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between p-4 border-b border-espresso/5">
                <div className="h-4 w-24 rounded bg-cream-dark/40 animate-pulse" />
                <div className="h-4 w-48 rounded bg-cream-dark/40 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 w-full mt-6">
      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {badges.map((badge, index) => {
          const Icon = badge.icon;
          return (
            <div
              key={index}
              className="flex gap-4 p-5 rounded-md border border-espresso/10 bg-cream-light hover:shadow-sm transition-shadow duration-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper/10 text-copper">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-serif text-sm font-semibold text-espresso">
                  {badge.title}
                </h3>
                <p className="mt-1 text-xs text-espresso/70 leading-relaxed">
                  {badge.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Specifications Section */}
      <div className="flex flex-col gap-5 text-left">
        <h2 className="font-serif text-2xl font-semibold text-espresso tracking-tight">
          Product Specifications
        </h2>
        <div className="overflow-hidden rounded-md border border-espresso/10 bg-cream-light">
          <table className="w-full border-collapse text-left text-xs md:text-sm">
            <thead>
              <tr className="border-b border-espresso/10 bg-espresso/5">
                <th className="px-4 py-3 font-semibold text-espresso uppercase tracking-wider w-1/3">
                  Specification
                </th>
                <th className="px-4 py-3 font-semibold text-espresso uppercase tracking-wider">
                  Detail
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/10">
              {specs.map((spec, index) => (
                <tr key={index} className="hover:bg-espresso/5 transition-colors">
                  <td className="px-4 py-3 font-semibold text-espresso">
                    {spec.name}
                  </td>
                  <td className="px-4 py-3 text-espresso/80 font-sans">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
