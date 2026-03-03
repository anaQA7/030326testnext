import { useState } from 'react';
import { X, MapPin, Minus, Plus } from 'lucide-react';
import { SearchCriteria } from '@/types/property';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchCriteria: SearchCriteria;
  onSearch: (criteria: SearchCriteria) => void;
}

const popularDestinations = [
  'Paris, France',
  'Tokyo, Japan',
  'New York, USA',
  'Bali, Indonesia',
  'Barcelona, Spain',
  'London, UK',
];

export function SearchModal({ isOpen, onClose, searchCriteria, onSearch }: SearchModalProps) {
  const [localCriteria, setLocalCriteria] = useState<SearchCriteria>(searchCriteria);
  const [activeTab, setActiveTab] = useState<'location' | 'dates' | 'guests'>('location');

  if (!isOpen) return null;

  const handleSearch = () => {
    onSearch(localCriteria);
    onClose();
  };

  const adjustGuests = (delta: number) => {
    const newGuests = Math.max(1, localCriteria.guests + delta);
    setLocalCriteria({ ...localCriteria, guests: newGuests });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-screen flex items-start justify-center pt-20 px-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full animate-in slide-in-from-bottom-4 duration-400">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-serif font-semibold text-text-primary">
                Plan your next adventure
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              {(['location', 'dates', 'guests'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-text-primary border-b-2 border-[#FF385C]'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Location Tab */}
              {activeTab === 'location' && (
                <div className="space-y-6">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                    <input
                      type="text"
                      value={localCriteria.location}
                      onChange={(e) =>
                        setLocalCriteria({ ...localCriteria, location: e.target.value })
                      }
                      placeholder="Where are you going?"
                      className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-[#FF385C] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-text-primary mb-4">
                      Popular destinations
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {popularDestinations.map((destination) => (
                        <button
                          key={destination}
                          onClick={() =>
                            setLocalCriteria({ ...localCriteria, location: destination })
                          }
                          className="p-4 border border-gray-200 rounded-xl hover:border-[#FF385C] hover:bg-pink-50 transition-colors text-left"
                        >
                          <div className="text-sm font-medium text-text-primary">
                            {destination}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Dates Tab */}
              {activeTab === 'dates' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-semibold text-text-primary mb-2 block">
                        Check-in
                      </label>
                      <Calendar
                        mode="single"
                        selected={localCriteria.checkIn || undefined}
                        onSelect={(date) =>
                          setLocalCriteria({ ...localCriteria, checkIn: date || null })
                        }
                        disabled={(date) => date < new Date()}
                        className="rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-text-primary mb-2 block">
                        Check-out
                      </label>
                      <Calendar
                        mode="single"
                        selected={localCriteria.checkOut || undefined}
                        onSelect={(date) =>
                          setLocalCriteria({ ...localCriteria, checkOut: date || null })
                        }
                        disabled={(date) =>
                          date < (localCriteria.checkIn || new Date())
                        }
                        className="rounded-xl border"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Guests Tab */}
              {activeTab === 'guests' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-6 border border-gray-200 rounded-xl">
                    <div>
                      <div className="text-lg font-semibold text-text-primary">Guests</div>
                      <div className="text-sm text-text-secondary">
                        How many people are traveling?
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => adjustGuests(-1)}
                        disabled={localCriteria.guests <= 1}
                        className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#FF385C] disabled:opacity-30 disabled:hover:border-gray-300 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-xl font-semibold w-12 text-center">
                        {localCriteria.guests}
                      </span>
                      <button
                        onClick={() => adjustGuests(1)}
                        className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#FF385C] transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200">
              <button
                onClick={() =>
                  setLocalCriteria({
                    location: '',
                    checkIn: null,
                    checkOut: null,
                    guests: 1,
                  })
                }
                className="text-sm font-medium text-text-secondary hover:text-text-primary underline transition-colors"
              >
                Clear all
              </button>
              <Button
                onClick={handleSearch}
                className="bg-[#FF385C] hover:bg-[#E31C5F] text-white px-8 py-6 rounded-xl text-base font-semibold"
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
