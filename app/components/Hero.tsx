import { Heart, MapPin, Calendar, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

type View = 'home' | 'centers' | 'donors' | 'dashboard' | 'achievements' | 'auth';

interface HeroProps {
  onGetStarted: (view: View) => void;
}

export function Hero({ onGetStarted}: HeroProps) {
  const stats = [
    { icon: Heart, value: '50,000+', label: 'Lives Saved' },
    { icon: MapPin, value: '200+', label: 'Donation Centers' },
    { icon: Calendar, value: '1,000+', label: 'Monthly Donations' },
    { icon: Award, value: '25,000+', label: 'Active Donors' },
  ];

  return (
    <div className="relative bg-gradient-to-br from-red-50 via-pink-50 to-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-red-200 shadow-sm">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span className="text-sm text-gray-700">Be a hero, donate blood today</span>
            </div>

            <h1 className="text-4xl lg:text-6xl text-gray-900">
              Save Lives with{' '}
              <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                Every Drop
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              Join Blood Me and become part of a community dedicated to saving lives. 
              Find nearby donation centers, book appointments seamlessly, and track your 
              impact with our gamified platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onGetStarted('centers')}
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/25 transition-all"
              >
                Find Donation Centers
              </button>
              <button
                onClick={() => onGetStarted('donors')}
                className="px-8 py-4 bg-emerald-600 text-white rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
              >
                Find Donors
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-2 text-red-600">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-2xl text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1615461066159-fea0960485d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZG9uYXRpb24lMjBob3NwaXRhbHxlbnwxfHx8fDE3Njc1MzM5OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Blood donation center"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <div className="text-2xl text-gray-900">1 Donation</div>
                  <div className="text-sm text-gray-600">Can save 5 lives</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
