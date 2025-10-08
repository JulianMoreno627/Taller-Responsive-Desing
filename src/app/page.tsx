"use client";

import React, { useState } from 'react';
import {
  Search, Bell, ChevronLeft, ChevronRight, Plus, Settings,
  LogOut, Users, Clock, PlayCircle, Home, TrendingUp, Heart
} from 'lucide-react';

export default function NetflixInterface() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'} transition-colors duration-300`}>

      <div className="flex">
        

        <div className={`w-64 ${isDarkMode ? 'bg-gray-950' : 'bg-white'} h-screen p-6 hidden lg:block border-r ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-red-600">Netflix.</h1>
          </div>

          <div className="mb-8">
            <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'} mb-4 uppercase tracking-wider`}>Menu</p>
            
            <nav className="space-y-3">
              <div className="flex items-center gap-3 text-red-600 font-medium cursor-pointer">
                <Home size={20} />
                <span>Browse</span>
              </div>
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <Clock size={20} />
                <span>Watchlist</span>
              </div>
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <TrendingUp size={20} />
                <span>Coming soon</span>
              </div>
            </nav>
          </div>

          <div className="mb-8">
            <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'} mb-4 uppercase tracking-wider`}>Social</p>
            
            <nav className="space-y-3">
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <Users size={20} />
                <span>Friends</span>
              </div>
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <Users size={20} />
                <span>Parties</span>
              </div>
            </nav>
          </div>

          <div className="mb-8">
            <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'} mb-4 uppercase tracking-wider`}>General</p>
            
            <nav className="space-y-3">
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <Settings size={20} />
                <span>Settings</span>
              </div>
              <div className={`flex items-center gap-3 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} cursor-pointer transition-colors`}>
                <LogOut size={20} />
                <span>Log out</span>
              </div>
            </nav>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-2xl p-4 text-center`}>
            <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-3xl">🍿</span>
            </div>
            <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Popcorn Addict</h3>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mb-4`}>4.2h viewing time</p>
            <button className={`w-full py-2 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              View challenges
            </button>
          </div>
        </div>

        <div className="flex-1">
          <header className={`${isDarkMode ? 'bg-gray-950' : 'bg-white'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'} px-6 py-4`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className={`${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                  <ChevronLeft size={24} />
                </button>
                <button className={`${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                  <ChevronRight size={24} />
                </button>
                
                <div className={`relative w-96 hidden md:block`}>
                  <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} size={20} />
                  <input
                    type="text"
                    placeholder="Search..."
                    className={`w-full pl-10 pr-4 py-2 rounded-full ${isDarkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-500'} focus:outline-none focus:ring-2 focus:ring-red-500`}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button className="relative">
                  <Bell className={`${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`} size={20} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></span>
                </button>
                
                <button className="relative">
                  <Heart className={`${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`} size={20} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></span>
                </button>

                <div className="flex items-center gap-3">
                  <img
                    src="/"
                    alt="Profile"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="hidden md:block">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ramona F.</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Level 12</p>
                  </div>
                </div>

                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
                >
                  {isDarkMode ? '🌙' : '☀️'}
                </button>
              </div>
            </div>
          </header>

          <div className="p-6">
            <div className="relative h-96 rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-gray-900 to-gray-700">
              <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'1200\' height=\'400\'%3E%3Cdefs%3E%3ClinearGradient id=\'sky\' x1=\'0%25\' y1=\'0%25\' x2=\'0%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23667084\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23334155\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23sky)\' width=\'1200\' height=\'400\'/%3E%3C/svg%3E")'}}></div>
              
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`px-3 py-1 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-full text-xs font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  10XP / episode
                </span>
                <div className="flex -space-x-2">
                  <img src="https://i.pravatar.cc/24?img=2" alt="" className="w-6 h-6 rounded-full border-2 border-gray-800" />
                  <img src="https://i.pravatar.cc/24?img=3" alt="" className="w-6 h-6 rounded-full border-2 border-gray-800" />
                  <img src="https://i.pravatar.cc/24?img=4" alt="" className="w-6 h-6 rounded-full border-2 border-gray-800" />
                </div>
                <span className="text-white text-xs">+3 friends are watching</span>
              </div>

              <div className="absolute bottom-8 left-8">
                <h2 className="text-5xl font-bold text-white mb-3">The Witcher</h2>
                <div className="flex items-center gap-4 text-white/80 text-sm mb-6">
                  <span>89% Match</span>
                  <span>2 seasons</span>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2">
                    <PlayCircle size={20} />
                    Watch
                  </button>
                  <button className={`p-3 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'} rounded-lg transition-colors`}>
                    <Plus className={isDarkMode ? 'text-white' : 'text-gray-900'} size={20} />
                  </button>
                </div>
              </div>

              <div className="absolute bottom-8 right-8 flex gap-3">
                <div className="w-16 h-20 bg-gray-700 rounded"></div>
                <div className="w-16 h-20 bg-orange-500 rounded"></div>
                <div className="w-16 h-20 bg-gray-600 rounded"></div>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Parties</h3>
                <div className={`w-24 h-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'} rounded-full`}>
                  <div className="w-1/3 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center cursor-pointer group">
                  <div className="w-20 h-20 mx-auto mb-2 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-2xl">🏰</span>
                  </div>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Cadaver</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Horror marathon</p>
                </div>

                <div className="text-center cursor-pointer group">
                  <div className="w-20 h-20 mx-auto mb-2 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-2xl">⚔️</span>
                  </div>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Bladerunner 2049</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Sci-fi binge</p>
                </div>

                <div className="text-center cursor-pointer group">
                  <div className="w-20 h-20 mx-auto mb-2 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-2xl">👾</span>
                  </div>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Monsters Inc.</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Don't make me grow up</p>
                </div>

                <div className="text-center cursor-pointer group">
                  <div className="w-20 h-20 mx-auto mb-2 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform">
                    <div className="grid grid-cols-2 gap-0.5 h-full">
                      <img src="https://i.pravatar.cc/40?img=5" alt="" className="w-full h-full object-cover" />
                      <img src="https://i.pravatar.cc/40?img=6" alt="" className="w-full h-full object-cover" />
                      <img src="https://i.pravatar.cc/40?img=7" alt="" className="w-full h-full object-cover" />
                      <img src="https://i.pravatar.cc/40?img=8" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Friends</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>We were on a break!</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Continue watching</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="relative group cursor-pointer">
                  <div className={`aspect-video rounded-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900"></div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 bg-black/60 text-white text-xs rounded">10XP</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                    <div className="h-full w-3/4 bg-red-600"></div>
                  </div>
                  <p className={`mt-2 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Haunting of Hill House</p>
                </div>

                <div className="relative group cursor-pointer">
                  <div className={`aspect-video rounded-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div className="w-full h-full bg-gradient-to-br from-green-700 to-gray-900"></div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 bg-black/60 text-white text-xs rounded">10XP</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                    <div className="h-full w-1/2 bg-red-600"></div>
                  </div>
                  <p className={`mt-2 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ratched</p>
                </div>

                <div className="relative group cursor-pointer">
                  <div className={`aspect-video rounded-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div className="w-full h-full bg-gradient-to-br from-yellow-600 to-gray-800"></div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 bg-black/60 text-white text-xs rounded">10XP</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                    <div className="h-full w-1/3 bg-red-600"></div>
                  </div>
                  <p className={`mt-2 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>El Camino</p>
                </div>

                <div className="relative group cursor-pointer">
                  <div className={`aspect-video rounded-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div className="w-full h-full bg-gradient-to-br from-purple-700 to-pink-900"></div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 bg-black/60 text-white text-xs rounded">10XP</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                    <div className="h-full w-2/3 bg-red-600"></div>
                  </div>
                  <p className={`mt-2 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Stranger Things</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`w-20 ${isDarkMode ? 'bg-gray-950' : 'bg-white'} border-l ${isDarkMode ? 'border-gray-800' : 'border-gray-200'} p-4 hidden xl:block`}>
          <div className="space-y-4">
            <button className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white text-2xl font-bold mx-auto">
              +
            </button>
            
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="relative">
                <img
                  src={`https://i.pravatar.cc/48?img=${i + 10}`}
                  alt=""
                  className="w-12 h-12 rounded-full mx-auto cursor-pointer hover:ring-2 hover:ring-red-600 transition-all"
                />
                {i <= 3 && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}