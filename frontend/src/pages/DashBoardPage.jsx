import React, { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import { useAuth } from "../context/AuthContext";
import { ChevronLeft, ChevronRight, Eye, Info, Calendar, TrendingUp, Award } from 'lucide-react';
import axios from 'axios';

function DashBoardPage() {
  const { user, loading: authLoading } = useAuth();
  const [currentMonth, setCurrentMonth] = useState('January');
  const [currentYear, setCurrentYear] = useState(2026);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data from backend
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/dashboard');
        setDashboardData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Generate calendar days
  const calendarDays = [
    { day: 28, prevMonth: true }, { day: 29, prevMonth: true }, { day: 30, prevMonth: true }, { day: 31, prevMonth: true },
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
    { day: 1, nextMonth: true }, { day: 2, nextMonth: true }, { day: 3, nextMonth: true }, { day: 4, nextMonth: true }, 
    { day: 5, nextMonth: true }, { day: 6, nextMonth: true }, { day: 7, nextMonth: true }
  ];

  // Generate heatmap data
  const generateHeatmap = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map(month => ({
      month,
      weeks: Array(5).fill(null).map(() => 
        Array(7).fill(null).map(() => Math.random() > 0.8 ? Math.floor(Math.random() * 4) : 0)
      )
    }));
  };

  const heatmapData = generateHeatmap();

  // Use real data from backend or show default
  const totalSolved = dashboardData?.totalSubmissions || 0;
  const totalProblems = 631;
  const easySolved = dashboardData?.easySolved || 0;
  const mediumSolved = dashboardData?.mediumSolved || 0;
  const hardSolved = dashboardData?.hardSolved || 0;

  // Recent submissions from backend or default
  const recentSubmissions = dashboardData?.recentSubmissions || [];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="h-screen bg-zinc-950 flex flex-col">
      <Navbar />
      
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex">
          
          {/* Left Sidebar - Profile Card Component */}
          <div className="w-80 border-r border-zinc-800/50 bg-zinc-950">
            <ProfileCard />
          </div>

          {/* Right Main Content - Dashboard */}
          <div className="flex-1 h-full bg-zinc-950 text-white overflow-y-auto">
            <div className="p-6 space-y-6">
              
              {/* Welcome Message */}
              <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/20 rounded-2xl p-6">
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">{user?.name || 'Developer'}</span>! 👋
                </h1>
                <p className="text-zinc-400">Let's continue your coding journey today</p>
              </div>

              {/* Problem Solving Overview */}
              <div className="bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg">
                    <Award className="w-5 h-5 text-green-500" />
                  </div>
                  <h2 className="text-xl font-bold">Problem Solving Progress</h2>
                </div>
                
                <div className="flex items-center justify-center py-4">
                  <div className="relative">
                    {/* Circular Progress Ring */}
                    <svg className="w-72 h-72 -rotate-90">
                      <circle
                        cx="144"
                        cy="144"
                        r="120"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="16"
                        className="text-zinc-800"
                      />
                      <circle
                        cx="144"
                        cy="144"
                        r="120"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="16"
                        strokeDasharray={`${(totalSolved/totalProblems) * 754} 754`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#eab308" />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    {/* Center Content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                          {totalSolved}
                        </div>
                        <div className="text-2xl text-zinc-600 font-semibold mb-1">/{totalProblems}</div>
                        <div className="text-zinc-500 text-sm font-medium">Solved</div>
                      </div>
                    </div>
                    
                    {/* Difficulty Breakdown */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-40 space-y-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div className="text-green-500 font-semibold text-sm">Easy</div>
                        </div>
                        <div className="text-white text-lg font-bold">
                          {easySolved}<span className="text-zinc-600 text-base font-normal">/173</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <div className="text-yellow-500 font-semibold text-sm">Medium</div>
                        </div>
                        <div className="text-white text-lg font-bold">
                          {mediumSolved}<span className="text-zinc-600 text-base font-normal">/352</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <div className="text-red-500 font-semibold text-sm">Hard</div>
                        </div>
                        <div className="text-white text-lg font-bold">
                          {hardSolved}<span className="text-zinc-600 text-base font-normal">/106</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendar */}
              <div className="bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{currentYear}</div>
                      <div className="text-sm text-zinc-500">{currentMonth}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-zinc-500 hover:text-white transition-all duration-300">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-zinc-500 hover:text-white transition-all duration-300">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-xs font-semibold text-zinc-500 py-2">
                      {day}
                    </div>
                  ))}
                  {calendarDays.map((day, idx) => (
                    <div
                      key={idx}
                      className={`
                        aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-300
                        ${typeof day === 'object' && (day.prevMonth || day.nextMonth)
                          ? 'text-zinc-700 bg-zinc-900/20'
                          : 'text-white bg-zinc-800/30 hover:bg-zinc-800/50 cursor-pointer hover:scale-105'
                        }
                        ${day === 12 ? 'ring-2 ring-orange-500 bg-gradient-to-br from-orange-500/20 to-yellow-500/20' : ''}
                      `}
                    >
                      {typeof day === 'object' ? day.day : day}
                    </div>
                  ))}
                </div>

                {/* Streak Info */}
                <div className="bg-zinc-800/30 rounded-xl p-4 mb-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-500/10 rounded-lg">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      </div>
                      <div>
                        <span className="text-xs text-zinc-500 block">Current Streak</span>
                        <span className="text-lg font-bold text-white">{dashboardData?.currentStreak || 0} days</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-500/10 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <div>
                        <span className="text-xs text-zinc-500 block">Best Streak</span>
                        <span className="text-lg font-bold text-white">{dashboardData?.bestStreak || 0} days</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 group">
                  <span className="text-lg">⚡</span>
                  <span>Keep Your Streak Going</span>
                  <Info className="w-4 h-4 ml-auto opacity-70 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>

              {/* Submissions Heatmap */}
              <div className="bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Activity Overview</h2>
                      <p className="text-sm text-zinc-500">{totalSolved} submissions in {currentYear}</p>
                    </div>
                  </div>
                  <span className="text-zinc-600 text-sm font-mono">{currentYear}</span>
                </div>

                {/* Heatmap Grid */}
                <div className="mb-6 overflow-x-auto">
                  <div className="min-w-max">
                    <div className="flex gap-3">
                      {heatmapData.map((monthData, monthIdx) => (
                        <div key={monthIdx} className="flex-1 min-w-[60px]">
                          <div className="grid grid-cols-7 gap-1">
                            {monthData.weeks.map((week, weekIdx) => (
                              <React.Fragment key={weekIdx}>
                                {week.map((activity, dayIdx) => (
                                  <div
                                    key={`${weekIdx}-${dayIdx}`}
                                    className={`
                                      w-2.5 h-2.5 rounded-sm transition-all duration-300 cursor-pointer
                                      hover:ring-2 hover:ring-orange-500/50 hover:scale-125
                                      ${activity === 0 ? 'bg-zinc-800/50' : ''}
                                      ${activity === 1 ? 'bg-orange-900/50' : ''}
                                      ${activity === 2 ? 'bg-orange-700/70' : ''}
                                      ${activity === 3 ? 'bg-orange-500' : ''}
                                    `}
                                    title={`${monthData.month} - ${activity} submissions`}
                                  ></div>
                                ))}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-3 text-xs text-zinc-500 font-medium">
                      {heatmapData.map(month => (
                        <span key={month.month} className="min-w-[60px] text-center">{month.month}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-between bg-zinc-800/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span className="font-medium">Activity Level:</span>
                    <div className="flex items-center gap-2">
                      <span>Less</span>
                      <div className="flex gap-1.5">
                        <div className="w-4 h-4 bg-zinc-800/50 rounded-sm"></div>
                        <div className="w-4 h-4 bg-orange-900/50 rounded-sm"></div>
                        <div className="w-4 h-4 bg-orange-700/70 rounded-sm"></div>
                        <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
                      </div>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Submissions */}
              <div className="bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg">
                    <Eye className="w-5 h-5 text-blue-500" />
                  </div>
                  <h2 className="text-xl font-bold">Recent Submissions</h2>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-zinc-800/50">
                        <th className="text-left py-4 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Problem</th>
                        <th className="text-left py-4 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Language</th>
                        <th className="text-left py-4 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
                        <th className="text-right py-4 px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/30">
                      {recentSubmissions.length > 0 ? (
                        recentSubmissions.map((submission, idx) => (
                          <tr key={idx} className="hover:bg-zinc-800/20 transition-colors group">
                            <td className="py-4 px-4">
                              <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">
                                {submission.problemId || 'Problem'}
                              </div>
                              <div className="text-sm text-zinc-500 font-mono">
                                {submission.createdAt ? new Date(submission.createdAt).toLocaleTimeString() : '-'}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20">
                                {submission.language}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                ✓ Submitted
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <button className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-zinc-500 hover:text-white transition-all duration-300">
                                <Eye className="w-5 h-5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="py-8 text-center text-zinc-500">
                            No submissions yet. Start solving problems!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default DashBoardPage;