import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DonationCenters } from './components/DonationCenters';
import { FindDonors } from './components/FindDonors';
import { Auth } from './components/Auth';
import { BookingModal, BookingData } from './components/BookingModal';
import { Dashboard, UserData } from './components/Dashboard';
import { Achievements } from './components/Achievements';
import { toast, Toaster } from 'sonner';

type View = 'home' | 'centers' | 'donors' | 'dashboard' | 'achievements' | 'auth';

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

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCenter, setSelectedCenter] = useState<DonationCenter | null>(null);
  const [userData, setUserData] = useState<UserData>(() => {
    // Load from localStorage or use default
    const saved = localStorage.getItem('bloodme_user_data');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      name: 'Alex Johnson',
      bloodType: 'O+',
      totalDonations: 8,
      points: 850,
      level: 3,
      streak: 15,
      nextDonation: '2026-02-15',
      donations: [
        {
          id: '1',
          date: '2025-12-10',
          center: 'Central Blood Bank',
          type: 'Whole Blood',
        },
        {
          id: '2',
          date: '2025-10-05',
          center: 'Memorial Hospital Blood Center',
          type: 'Whole Blood',
        },
        {
          id: '3',
          date: '2025-08-20',
          center: 'Community Health Center',
          type: 'Platelets',
        },
        {
          id: '4',
          date: '2025-06-15',
          center: 'Central Blood Bank',
          type: 'Whole Blood',
        },
        {
          id: '5',
          date: '2025-04-10',
          center: 'Healthcare Plus Blood Bank',
          type: 'Whole Blood',
        },
        {
          id: '6',
          date: '2025-02-05',
          center: 'Memorial Hospital Blood Center',
          type: 'Whole Blood',
        },
        {
          id: '7',
          date: '2024-12-01',
          center: 'City Medical Donation Center',
          type: 'Whole Blood',
        },
        {
          id: '8',
          date: '2024-10-15',
          center: 'Central Blood Bank',
          type: 'Whole Blood',
        },
      ],
      upcomingAppointments: [
        {
          id: '1',
          date: '2026-01-15',
          time: '10:00 AM',
          center: 'Central Blood Bank',
        },
      ],
    };
  });

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bloodme_user_data', JSON.stringify(userData));
  }, [userData]);

  const handleBookAppointment = (center: DonationCenter) => {
    setSelectedCenter(center);
  };

  const handleConfirmBooking = (booking: BookingData) => {
    // Add new appointment
    const newAppointment = {
      id: Date.now().toString(),
      date: booking.date,
      time: booking.time,
      center: booking.centerName,
    };

    setUserData((prev) => ({
      ...prev,
      upcomingAppointments: [...prev.upcomingAppointments, newAppointment],
      points: prev.points + 50, // Bonus points for booking
    }));

    toast.success('Appointment booked successfully!', {
      description: `${booking.centerName} on ${new Date(booking.date).toLocaleDateString()} at ${booking.time}`,
    });

    setSelectedCenter(null);
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onNavigate={handleNavigate} userPoints={userData.points} />

      {/* Views */}
      {currentView === 'home' && <Hero onGetStarted={handleNavigate} />}

      {currentView === 'centers' && (
        <DonationCenters onBookAppointment={handleBookAppointment} />
      )}

      {currentView === 'donors' && (
        <FindDonors onGoToCenters={() => handleNavigate('centers')} />
      )}

      {currentView === 'dashboard' && (
        <Dashboard userData={userData} onViewAchievements={() => handleNavigate('achievements')} />
      )}

      {currentView === 'achievements' && <Achievements userData={userData} />}

      {currentView === 'auth' && (
        <Auth onSuccess={() => handleNavigate('dashboard')} />
      )}

      {/* Booking Modal */}
      <BookingModal
        center={selectedCenter}
        onClose={() => setSelectedCenter(null)}
        onConfirm={handleConfirmBooking}
      />

      {/* Toast Notifications */}
      <Toaster position="top-right" richColors />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">❤️</span>
                </div>
                <span className="text-lg text-gray-900">Blood Me</span>
              </div>
              <p className="text-sm text-gray-600">
                Connecting donors with donation centers to save lives, one drop at a time.
              </p>
            </div>

            <div>
              <h4 className="text-sm text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <button onClick={() => handleNavigate('home')} className="hover:text-red-600">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('donors')} className="hover:text-red-600">
                    Find Donors
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('dashboard')} className="hover:text-red-600">
                    Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('achievements')} className="hover:text-red-600">
                    Achievements
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-red-600">
                    About Blood Donation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-600">
                    Eligibility
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-600">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-600">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm text-gray-900 mb-4">Emergency</h4>
              <p className="text-sm text-gray-600 mb-2">Need blood urgently?</p>
              <a
                href="tel:911"
                className="inline-block px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
              >
                Call Emergency
              </a>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>© 2026 Blood Me. All rights reserved. Saving lives together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
