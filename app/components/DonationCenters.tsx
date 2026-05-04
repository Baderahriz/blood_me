import { useState, useMemo } from 'react';
import { MapPin, Clock, Phone, Star, Search, Calendar } from 'lucide-react';

interface DonationCenter {
  id: string;
  name: string;
  address: string;
  city: string;
  distance: number;
  rating: number;
  hours: string;
  phone: string;
  bloodTypes: string[];
  urgentNeeds: string[];
}

interface DonationCentersProps {
  onBookAppointment: (center: DonationCenter) => void;
}

const MOCK_CENTERS: DonationCenter[] = [
  {
    id: '1',
    name: 'Central Blood Bank',
    address: '123 Main Street',
    city: 'New York',
    distance: 2.3,
    rating: 4.8,
    hours: 'Mon-Sat: 8AM-6PM',
    phone: '(555) 123-4567',
    bloodTypes: ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-'],
    urgentNeeds: ['O-', 'AB+'],
  },
  {
    id: '2',
    name: 'Community Health Center',
    address: '456 Oak Avenue',
    city: 'Brooklyn',
    distance: 3.7,
    rating: 4.6,
    hours: 'Mon-Fri: 9AM-5PM',
    phone: '(555) 234-5678',
    bloodTypes: ['O+', 'A+', 'B+', 'AB+'],
    urgentNeeds: ['O+'],
  },
  {
    id: '3',
    name: 'Memorial Hospital Blood Center',
    address: '789 Park Place',
    city: 'Queens',
    distance: 4.2,
    rating: 4.9,
    hours: 'Mon-Sun: 7AM-9PM',
    phone: '(555) 345-6789',
    bloodTypes: ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-'],
    urgentNeeds: ['O-', 'B-'],
  },
  {
    id: '4',
    name: 'City Medical Donation Center',
    address: '321 Broadway',
    city: 'Manhattan',
    distance: 5.1,
    rating: 4.7,
    hours: 'Mon-Sat: 8AM-7PM',
    phone: '(555) 456-7890',
    bloodTypes: ['O+', 'A+', 'AB+'],
    urgentNeeds: [],
  },
  {
    id: '5',
    name: 'Riverside Blood Services',
    address: '654 River Road',
    city: 'Bronx',
    distance: 6.8,
    rating: 4.5,
    hours: 'Tue-Sat: 9AM-6PM',
    phone: '(555) 567-8901',
    bloodTypes: ['O+', 'A+', 'B+', 'AB+', 'O-'],
    urgentNeeds: ['AB+'],
  },
  {
    id: '6',
    name: 'Healthcare Plus Blood Bank',
    address: '987 Madison Ave',
    city: 'Manhattan',
    distance: 7.5,
    rating: 4.8,
    hours: 'Mon-Fri: 8AM-8PM',
    phone: '(555) 678-9012',
    bloodTypes: ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-'],
    urgentNeeds: ['A-'],
  },
];

export function DonationCenters({ onBookAppointment }: DonationCentersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');

  const cities = useMemo(() => {
    const citySet = new Set(MOCK_CENTERS.map((c) => c.city));
    return ['all', ...Array.from(citySet)];
  }, []);

  const filteredCenters = useMemo(() => {
    return MOCK_CENTERS.filter((center) => {
      const matchesSearch =
        center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        center.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        center.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity = selectedCity === 'all' || center.city === selectedCity;

      return matchesSearch && matchesCity;
    });
  }, [searchQuery, selectedCity]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-3xl text-gray-900">Find Donation Centers</h2>
          <p className="text-gray-600">
            Discover blood donation centers near you and book your appointment today
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, address, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city === 'all' ? 'All Cities' : city}
              </option>
            ))}
          </select>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-600">
          Showing {filteredCenters.length} {filteredCenters.length === 1 ? 'center' : 'centers'}
        </div>

        {/* Centers Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCenters.map((center) => (
            <div
              key={center.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl text-gray-900">{center.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-600">{center.rating}</span>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm">
                    {center.distance} mi
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>
                      {center.address}, {center.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    <span>{center.hours}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span>{center.phone}</span>
                  </div>
                </div>

                {/* Blood Types */}
                <div className="space-y-2">
                  <div className="text-sm text-gray-700">Accepting:</div>
                  <div className="flex flex-wrap gap-2">
                    {center.bloodTypes.map((type) => (
                      <span
                        key={type}
                        className={`px-2 py-1 rounded text-xs ${
                          center.urgentNeeds.includes(type)
                            ? 'bg-red-100 text-red-700 border border-red-200'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {type}
                        {center.urgentNeeds.includes(type) && ' ⚡'}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Urgent Needs */}
                {center.urgentNeeds.length > 0 && (
                  <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg">
                    <span className="text-sm text-red-700">
                      Urgent need: {center.urgentNeeds.join(', ')}
                    </span>
                  </div>
                )}

                {/* CTA */}
                <button
                  onClick={() => onBookAppointment(center)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCenters.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No donation centers found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
