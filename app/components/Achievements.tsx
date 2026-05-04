import { Award, Lock, Check, TrendingUp, Heart, Calendar, Star, Trophy } from 'lucide-react';

interface AchievementsProps {
  userData: {
    totalDonations: number;
    streak: number;
    points: number;
    level: number;
  };
}

interface Achievement {
  id: string;
  icon: string;
  name: string;
  description: string;
  requirement: number;
  currentProgress: number;
  unlocked: boolean;
  points: number;
  category: 'donations' | 'streak' | 'points' | 'special';
}

export function Achievements({ userData }: AchievementsProps) {
  const achievements: Achievement[] = [
    // Donation Achievements
    {
      id: 'first-drop',
      icon: '🎯',
      name: 'First Drop',
      description: 'Complete your first blood donation',
      requirement: 1,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 1,
      points: 100,
      category: 'donations',
    },
    {
      id: 'helping-hand',
      icon: '🤝',
      name: 'Helping Hand',
      description: 'Donate blood 3 times',
      requirement: 3,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 3,
      points: 200,
      category: 'donations',
    },
    {
      id: 'regular-hero',
      icon: '⭐',
      name: 'Regular Hero',
      description: 'Complete 5 blood donations',
      requirement: 5,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 5,
      points: 300,
      category: 'donations',
    },
    {
      id: 'diamond-donor',
      icon: '💎',
      name: 'Diamond Donor',
      description: 'Donate blood 10 times',
      requirement: 10,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 10,
      points: 500,
      category: 'donations',
    },
    {
      id: 'life-saver',
      icon: '👑',
      name: 'Life Saver',
      description: 'Complete 20 donations',
      requirement: 20,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 20,
      points: 1000,
      category: 'donations',
    },
    {
      id: 'legend',
      icon: '🏆',
      name: 'Legend',
      description: 'Reach 50 blood donations',
      requirement: 50,
      currentProgress: userData.totalDonations,
      unlocked: userData.totalDonations >= 50,
      points: 2500,
      category: 'donations',
    },

    // Streak Achievements
    {
      id: 'streak-starter',
      icon: '🔥',
      name: 'On Fire',
      description: 'Maintain a 7-day streak',
      requirement: 7,
      currentProgress: userData.streak,
      unlocked: userData.streak >= 7,
      points: 150,
      category: 'streak',
    },
    {
      id: 'streak-master',
      icon: '⚡',
      name: 'Unstoppable',
      description: 'Maintain a 30-day streak',
      requirement: 30,
      currentProgress: userData.streak,
      unlocked: userData.streak >= 30,
      points: 500,
      category: 'streak',
    },
    {
      id: 'streak-legend',
      icon: '🌟',
      name: 'Streak Legend',
      description: 'Maintain a 100-day streak',
      requirement: 100,
      currentProgress: userData.streak,
      unlocked: userData.streak >= 100,
      points: 2000,
      category: 'streak',
    },

    // Points Achievements
    {
      id: 'points-collector',
      icon: '💰',
      name: 'Point Collector',
      description: 'Earn 1,000 points',
      requirement: 1000,
      currentProgress: userData.points,
      unlocked: userData.points >= 1000,
      points: 0,
      category: 'points',
    },
    {
      id: 'points-master',
      icon: '💫',
      name: 'Point Master',
      description: 'Earn 5,000 points',
      requirement: 5000,
      currentProgress: userData.points,
      unlocked: userData.points >= 5000,
      points: 0,
      category: 'points',
    },

    // Special Achievements
    {
      id: 'early-bird',
      icon: '🌅',
      name: 'Early Bird',
      description: 'Book an appointment before 9 AM',
      requirement: 1,
      currentProgress: 0,
      unlocked: false,
      points: 50,
      category: 'special',
    },
    {
      id: 'community-hero',
      icon: '🌍',
      name: 'Community Hero',
      description: 'Visit 3 different donation centers',
      requirement: 3,
      currentProgress: 0,
      unlocked: false,
      points: 300,
      category: 'special',
    },
  ];

  const categories = [
    { id: 'donations', name: 'Donations', icon: Heart, color: 'red' },
    { id: 'streak', name: 'Streaks', icon: TrendingUp, color: 'orange' },
    { id: 'points', name: 'Points', icon: Award, color: 'amber' },
    { id: 'special', name: 'Special', icon: Star, color: 'purple' },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;
  const completionPercentage = (unlockedCount / totalCount) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-3xl text-gray-900">Achievements</h2>
          <p className="text-gray-600">
            Track your progress and unlock badges by continuing your donation journey
          </p>

          {/* Progress Overview */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl text-gray-900">
                  {unlockedCount} / {totalCount} Unlocked
                </div>
                <div className="text-sm text-gray-600 mt-1">{completionPercentage.toFixed(0)}% Complete</div>
              </div>
              <Trophy className="w-12 h-12 text-purple-600" />
            </div>
            <div className="h-3 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Achievements by Category */}
        {categories.map((category) => {
          const CategoryIcon = category.icon;
          const categoryAchievements = achievements.filter((a) => a.category === category.id);
          const categoryUnlocked = categoryAchievements.filter((a) => a.unlocked).length;

          const colorClasses = {
            red: 'text-red-600 bg-red-50 border-red-200',
            orange: 'text-orange-600 bg-orange-50 border-orange-200',
            amber: 'text-amber-600 bg-amber-50 border-amber-200',
            purple: 'text-purple-600 bg-purple-50 border-purple-200',
          }[category.color];

          return (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl text-gray-900 flex items-center gap-2">
                  <CategoryIcon className={`w-6 h-6 ${colorClasses.split(' ')[0]}`} />
                  {category.name}
                </h3>
                <span className="text-sm text-gray-500">
                  {categoryUnlocked}/{categoryAchievements.length}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryAchievements.map((achievement) => {
                  const progress = Math.min(
                    (achievement.currentProgress / achievement.requirement) * 100,
                    100
                  );

                  return (
                    <div
                      key={achievement.id}
                      className={`relative border rounded-xl p-6 transition-all ${
                        achievement.unlocked
                          ? 'bg-white border-gray-200 shadow-sm hover:shadow-md'
                          : 'bg-gray-50 border-gray-200 opacity-75'
                      }`}
                    >
                      {/* Unlocked Badge */}
                      {achievement.unlocked && (
                        <div className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}

                      {/* Icon */}
                      <div
                        className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${
                          achievement.unlocked ? 'bg-gradient-to-br from-gray-50 to-gray-100' : 'bg-gray-200'
                        }`}
                      >
                        <span className="text-3xl">
                          {achievement.unlocked ? achievement.icon : <Lock className="w-8 h-8 text-gray-400" />}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h4 className="text-lg text-gray-900">{achievement.name}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>

                        {/* Progress */}
                        {!achievement.unlocked && (
                          <div className="space-y-2 pt-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Progress</span>
                              <span className="text-gray-900">
                                {achievement.currentProgress}/{achievement.requirement}
                              </span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Points */}
                        {achievement.points > 0 && (
                          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                            achievement.unlocked ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
                          }`}>
                            <Award className="w-3 h-3" />
                            +{achievement.points} pts
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
