import { Heart, Calendar, Award, TrendingUp, Droplet, Clock, Target } from 'lucide-react';
import { format } from 'date-fns';

interface DashboardProps {
  userData: UserData;
  onViewAchievements: () => void;
}

export interface UserData {
  name: string;
  bloodType: string;
  totalDonations: number;
  points: number;
  level: number;
  streak: number;
  nextDonation: string | null;
  donations: Donation[];
  upcomingAppointments: Appointment[];
}

interface Donation {
  id: string;
  date: string;
  center: string;
  type: string;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  center: string;
}

export function Dashboard({ userData, onViewAchievements }: DashboardProps) {
  const progressToNextLevel = ((userData.points % 1000) / 1000) * 100;
  const pointsToNextLevel = 1000 - (userData.points % 1000);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h2 className="text-3xl text-gray-900">Welcome back, {userData.name}! 👋</h2>
          <p className="text-gray-600">Here's your donation journey so far</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Donations */}
          <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Heart className="w-8 h-8 fill-white" />
              <div className="text-right">
                <div className="text-3xl">{userData.totalDonations}</div>
                <div className="text-sm opacity-90">Donations</div>
              </div>
            </div>
            <div className="text-sm opacity-90">
              You've helped save up to {userData.totalDonations * 3} lives! 🎉
            </div>
          </div>

          {/* Points & Level */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8 text-amber-500" />
              <div className="text-right">
                <div className="text-3xl text-gray-900">{userData.points}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Level {userData.level}</div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500"
                  style={{ width: `${progressToNextLevel}%` }}
                />
              </div>
              <div className="text-xs text-gray-500">{pointsToNextLevel} pts to next level</div>
            </div>
          </div>

          {/* Streak */}
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8" />
              <div className="text-right">
                <div className="text-3xl">{userData.streak}</div>
                <div className="text-sm opacity-90">Day Streak</div>
              </div>
            </div>
            <div className="text-sm opacity-90">
              {userData.streak > 0 ? 'Keep it up! 🔥' : 'Start your streak today!'}
            </div>
          </div>

          {/* Blood Type */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Droplet className="w-8 h-8 fill-white" />
              <div className="text-right">
                <div className="text-3xl">{userData.bloodType}</div>
                <div className="text-sm opacity-90">Blood Type</div>
              </div>
            </div>
            <div className="text-sm opacity-90">Universal donor status</div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Appointments */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                Upcoming Appointments
              </h3>
            </div>

            {userData.upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {userData.upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">{apt.center}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {format(new Date(apt.date), 'MMMM d, yyyy')} at {apt.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No upcoming appointments</p>
                <p className="text-sm text-gray-400 mt-1">Book one to save lives!</p>
              </div>
            )}
          </div>

          {/* Recent Donations */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl text-gray-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                Recent Donations
              </h3>
            </div>

            {userData.donations.length > 0 ? (
              <div className="space-y-4">
                {userData.donations.slice(0, 5).map((donation) => (
                  <div key={donation.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-green-600 fill-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">{donation.center}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {format(new Date(donation.date), 'MMMM d, yyyy')} • {donation.type}
                      </div>
                    </div>
                    <div className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                      +100 pts
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No donations yet</p>
                <p className="text-sm text-gray-400 mt-1">Make your first donation!</p>
              </div>
            )}
          </div>
        </div>

        {/* Achievements Preview */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl text-gray-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                Achievement Showcase
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Keep donating to unlock more badges and rewards!
              </p>
            </div>
            <button
              onClick={onViewAchievements}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {[
              { icon: '🎯', name: 'First Drop', unlocked: userData.totalDonations >= 1 },
              { icon: '⭐', name: 'Regular Hero', unlocked: userData.totalDonations >= 5 },
              { icon: '🔥', name: 'On Fire', unlocked: userData.streak >= 7 },
              { icon: '💎', name: 'Diamond Donor', unlocked: userData.totalDonations >= 10 },
              { icon: '👑', name: 'Life Saver', unlocked: userData.totalDonations >= 20 },
              { icon: '🏆', name: 'Legend', unlocked: userData.totalDonations >= 50 },
            ].map((badge, index) => (
              <div
                key={index}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${
                  badge.unlocked
                    ? 'bg-white border-2 border-purple-300 shadow-sm'
                    : 'bg-gray-100 border border-gray-200 opacity-50'
                }`}
              >
                <div className="text-3xl">{badge.unlocked ? badge.icon : '🔒'}</div>
                <div className="text-xs text-center text-gray-700 px-2">{badge.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Donation Eligibility */}
        {userData.nextDonation && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-lg text-gray-900">Next Donation Eligible</div>
                <div className="text-sm text-gray-600 mt-1">
                  You can donate again on {format(new Date(userData.nextDonation), 'MMMM d, yyyy')}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
