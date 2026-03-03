import { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { SearchCriteria } from '@/types/property';

interface HeroSearchBarProps {
  onSearchClick: () => void;
  searchCriteria: SearchCriteria;
}

export function HeroSearchBar({ onSearchClick, searchCriteria }: HeroSearchBarProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatDateRange = () => {
    if (!searchCriteria.checkIn || !searchCriteria.checkOut) return 'Add dates';
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return `${searchCriteria.checkIn.toLocaleDateString('en-US', options)} - ${searchCriteria.checkOut.toLocaleDateString('en-US', options)}`;
  };

  return (
    <div className="sticky top-0 z-50 bg-[#FAF8F5] border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Logo/Brand */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF385C] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-serif font-semibold text-text-primary">Wanderlust</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-text-primary hover:text-[#FF385C] transition-colors">
              List your property
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className="bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all duration-200 cursor-pointer"
          onClick={onSearchClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-8 flex-1">
              {/* Location */}
              <div className="flex items-center gap-3 border-r border-gray-200 pr-8">
                <MapPin className="w-5 h-5 text-text-secondary" />
                <div>
                  <div className="text-xs font-medium text-text-secondary">Where</div>
                  <div className="text-sm font-medium text-text-primary">
                    {searchCriteria.location || 'Search destinations'}
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center gap-3 border-r border-gray-200 pr-8">
                <Calendar className="w-5 h-5 text-text-secondary" />
                <div>
                  <div className="text-xs font-medium text-text-secondary">When</div>
                  <div className="text-sm font-medium text-text-primary">
                    {formatDateRange()}
                  </div>
                </div>
              </div>

              {/* Guests */}
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-text-secondary" />
                <div>
                  <div className="text-xs font-medium text-text-secondary">Who</div>
                  <div className="text-sm font-medium text-text-primary">
                    {searchCriteria.guests > 0 ? `${searchCriteria.guests} guests` : 'Add guests'}
                  </div>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              className={`bg-[#FF385C] text-white rounded-full p-3 transition-transform duration-200 ${
                isHovered ? 'scale-105' : 'scale-100'
              }`}
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
