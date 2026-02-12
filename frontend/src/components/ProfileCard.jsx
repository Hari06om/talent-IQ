import React from 'react';
import { Trophy, Zap, Gift, BookOpen, Share2, Edit3, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function ProfileCard() {
  const { user } = useAuth();

  const getUserInitials = () => {
    if (!user?.name) return 'U';
    const names = user.name.split(' ');
    if (names.length >= 2) {
      return names[0][0] + names[1][0];
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  const getUsername = () => {
    if (!user?.email) return 'user';
    return user.email.split('@')[0];
  };

  return (
    <div className="h-full bg-zinc-950 overflow-y-auto">
      <div className="p-6 space-y-6">
        
        {/* Profile Header */}
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <div className="w-28 h-28 bg-gradient-to-br from-orange-500 via-orange-600 to-yellow-500 rounded-2xl overflow-hidden border-4 border-zinc-800 shadow-2xl shadow-orange-500/20 mx-auto">
              <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">{getUserInitials()}</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-zinc-950 shadow-lg"></div>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-white text-2xl font-bold tracking-tight">{user?.name || 'User'}</h2>
            <p className="text-zinc-500 text-sm">@{getUsername()}</p>
            <p className="text-zinc-600 text-xs font-mono">ID: {user?._id?.slice(-12) || '000-000-000'}</p>
          </div>
          
          <div className="flex items-center justify-center gap-3">
            <button className="bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold px-6 py-2.5 rounded-xl text-sm hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
            <button className="bg-zinc-900 text-white font-medium px-4 py-2.5 rounded-xl text-sm border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 transition-all duration-300 flex items-center gap-2">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

        {/* Achievements Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-lg">
              <Trophy className="w-5 h-5 text-yellow-500" />
            </div>
            <h3 className="text-white font-bold text-lg">Achievements</h3>
          </div>
          
          <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 text-center border border-zinc-800/50 space-y-2">
            <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-8 h-8 text-zinc-700" />
            </div>
            <p className="text-zinc-400 text-sm font-medium">No badges yet</p>
            <p className="text-zinc-600 text-xs leading-relaxed max-w-xs mx-auto">
              Complete monthly streaks or climb up the challenge leaderboard to earn badges
            </p>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

        {/* Byte Vault Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg">
              <Zap className="w-5 h-5 text-purple-500" />
            </div>
            <h3 className="text-white font-bold text-lg">Byte Vault</h3>
          </div>
          
          {/* Byte Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-semibold text-sm">Core Bytes</span>
                <div className="w-5 h-5 bg-zinc-800/50 rounded-full flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                  <Info className="w-3 h-3 text-zinc-500" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-purple-500/20 rounded-lg">
                  <Zap className="w-4 h-4 text-purple-400" fill="currentColor" />
                </div>
                <span className="text-white font-bold text-2xl">0</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-500/10 to-orange-600/5 rounded-xl p-4 border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-semibold text-sm">Epic Bytes</span>
                <div className="w-5 h-5 bg-zinc-800/50 rounded-full flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                  <Info className="w-3 h-3 text-zinc-500" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-yellow-500/20 rounded-lg">
                  <Gift className="w-4 h-4 text-yellow-400" fill="currentColor" />
                </div>
                <span className="text-white font-bold text-2xl">0</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-sm">Boost</span>
            </button>
            <button className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex items-center gap-2 justify-center">
              <Gift className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Claim</span>
            </button>
          </div>
          
          <button className="w-full bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-800 hover:to-zinc-700 text-white font-medium py-3 rounded-xl border border-zinc-700 transition-all duration-300 text-sm">
            View Byte Log
          </button>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

        {/* Languages Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="text-white font-bold text-lg">Languages</h3>
          </div>
          
          <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">
                  J
                </div>
                <div>
                  <span className="text-white font-semibold block">JavaScript</span>
                  <span className="text-zinc-500 text-xs">0 problems solved</span>
                </div>
              </div>
              <div className="text-zinc-600 group-hover:text-zinc-500 transition-colors">→</div>
            </div>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

        {/* Footer */}
        <div className="text-center space-y-2 pb-4">
          <button className="text-sm text-orange-500 hover:text-orange-400 font-medium transition-colors inline-flex items-center gap-1 group">
            <span>Take a page tour</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </button>
          <p className="text-zinc-600 text-xs">Learn more about the features</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
