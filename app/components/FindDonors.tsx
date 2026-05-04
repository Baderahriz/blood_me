import { useEffect, useMemo, useState } from 'react';
import { MapPin, Users, Droplet, Phone, Search, LocateFixed } from 'lucide-react';
import { toast } from 'sonner';

type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  city: string;
  distanceKm: number;
  lastDonation: string; // ISO date
  available: boolean;
  phone: string;
}

const MOCK_DONORS: Donor[] = [
  {
    id: 'd1',
    name: 'Bader Eddine Ahriz',
    bloodGroup: 'O-',
    city: 'New York',
    distanceKm: 2.4,
    lastDonation: '2025-11-20',
    available: true,
    phone: '+1 555-2012',
  },
  {
    id: 'd2',
    name: 'Ayoub Ait Ihia',
    bloodGroup: 'A-',
    city: 'New York',
    distanceKm: 4.1,
    lastDonation: '2025-10-02',
    available: false,
    phone: '+1 555-4310',
  },
  {
    id: 'd3',
    name: 'Bilal Oummi',
    bloodGroup: 'B+',
    city: 'Brooklyn',
    distanceKm: 6.7,
    lastDonation: '2025-12-15',
    available: true,
    phone: '+1 555-9281',
  },
  {
    id: 'd4',
    name: 'Moaad Lahssini',
    bloodGroup: 'AB-',
    city: 'Queens',
    distanceKm: 8.3,
    lastDonation: '2025-09-12',
    available: true,
    phone: '+1 555-6432',
  },
  {
    id: 'd5',
    name: 'Aisha Khan',
    bloodGroup: 'O-',
    city: 'Newark',
    distanceKm: 14.2,
    lastDonation: '2025-08-20',
    available: false,
    phone: '+1 555-7773',
  },
];

interface FindDonorsProps {
  onGoToCenters?: () => void;
}

export function FindDonors({ onGoToCenters }: FindDonorsProps) {
  const [queryCity, setQueryCity] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | ''>('');
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [useMyLocation, setUseMyLocation] = useState(false);
  const [maxDistance, setMaxDistance] = useState<number>(10);

  // Attempt geolocation to simulate distance filter enablement
  useEffect(() => {
    if (!useMyLocation) return;
    if (!('geolocation' in navigator)) {
      toast.error('Geolocation not supported');
      setUseMyLocation(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        toast.success('Location detected. Showing nearby donors.');
      },
      () => {
        toast.error('Unable to access location');
        setUseMyLocation(false);
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }, [useMyLocation]);

  const filtered = useMemo(() => {
    return MOCK_DONORS.filter((d) => {
      if (onlyAvailable && !d.available) return false;
      if (bloodGroup && d.bloodGroup !== bloodGroup) return false;
      if (queryCity && !d.city.toLowerCase().includes(queryCity.toLowerCase())) return false;
      if (useMyLocation && d.distanceKm > maxDistance) return false;
      return true;
    });
  }, [onlyAvailable, bloodGroup, queryCity, useMyLocation, maxDistance]);

  const handleRequest = (donor: Donor) => {
    toast.info(`Requested donation from ${donor.name}`, {
      description: `We will notify ${donor.name} about your request.`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-emerald-200 shadow-sm">
          <Users className="w-4 h-4 text-emerald-600" />
          <span className="text-sm text-gray-700">Find donors near you</span>
        </div>
        <h2 className="mt-4 text-3xl text-gray-900">Search Donors</h2>
        <p className="text-gray-600 mt-1">Filter by area and blood group to find matching donors.</p>
        {onGoToCenters && (
          <div className="mt-4">
            <button
              onClick={onGoToCenters}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-800 hover:bg-gray-50"
              title="Looking to donate? Find donation centers"
            >
              <MapPin className="w-4 h-4" />
              Find Donation Centers
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="col-span-2">
            <label className="block text-sm text-gray-700 mb-2">City or Area</label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  value={queryCity}
                  onChange={(e) => setQueryCity(e.target.value)}
                  placeholder="e.g. New York, Brooklyn"
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 outline-none"
                />
              </div>
              <button
                onClick={() => setUseMyLocation((v) => !v)}
                className={`px-4 py-2 rounded-lg border transition-all flex items-center gap-2 ${
                  useMyLocation
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                }`}
                title="Use my location"
              >
                <LocateFixed className="w-4 h-4" />
                {useMyLocation ? 'Using My Location' : 'Use My Location'}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Blood Group</label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value as BloodGroup | '')}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 outline-none"
            >
              <option value="">Any</option>
              {(['A+','A-','B+','B-','AB+','AB-','O+','O-'] as BloodGroup[]).map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Distance (km)</label>
            <input
              type="range"
              min={1}
              max={30}
              value={maxDistance}
              onChange={(e) => setMaxDistance(parseInt(e.target.value, 10))}
              className="w-full"
            />
            <div className="text-xs text-gray-600 mt-1">Show within {maxDistance} km</div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-600"
            />
            <span className="text-sm text-gray-700">Only donors currently available</span>
          </label>
          <button
            onClick={() => {
              setQueryCity('');
              setBloodGroup('');
              setOnlyAvailable(true);
              setUseMyLocation(false);
              setMaxDistance(10);
            }}
            className="ml-auto px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl text-gray-900">{filtered.length} donor(s) found</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d) => (
            <div key={d.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-gray-900 font-medium">{d.name}</div>
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <Droplet className="w-3 h-3 text-emerald-600" /> {d.bloodGroup}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gray-500" /> {d.city} • {d.distanceKm} km
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {d.available ? (
                  <span className="px-2 py-1 text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Available</span>
                ) : (
                  <span className="px-2 py-1 text-xs rounded-full bg-gray-50 text-gray-700 border border-gray-200">Unavailable</span>
                )}
                <span className="text-xs text-gray-600">Last donation: {new Date(d.lastDonation).toLocaleDateString()}</span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleRequest(d)}
                  className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                >
                  Request Donation
                </button>
                <a
                  href={`tel:${d.phone.replace(/\s/g, '')}`}
                  className="px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50"
                  title={`Call ${d.name}`}
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-600">
              <div>No donors match your filters. Try expanding your search.</div>
              {onGoToCenters && (
                <div className="mt-4">
                  <button
                    onClick={onGoToCenters}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                  >
                    Find Nearby Donation Centers
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
