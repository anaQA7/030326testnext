import { useState } from 'react';
import { DollarSign, Home, Wifi, Zap, SlidersHorizontal } from 'lucide-react';
import { FilterOptions } from '@/types/property';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { propertyTypes, amenitiesList } from '@/data/mockProperties';

interface FilterPillsProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FilterPills({ filters, onFiltersChange }: FilterPillsProps) {
  const [tempFilters, setTempFilters] = useState<FilterOptions>(filters);
  const [isOpen, setIsOpen] = useState(false);

  const activeFilterCount = [
    filters.priceRange[0] > 0 || filters.priceRange[1] < 1000,
    filters.propertyTypes.length > 0,
    filters.amenities.length > 0,
    filters.instantBook,
  ].filter(Boolean).length;

  const handleApply = () => {
    onFiltersChange(tempFilters);
    setIsOpen(false);
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      priceRange: [0, 1000],
      propertyTypes: [],
      amenities: [],
      instantBook: false,
    };
    setTempFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const togglePropertyType = (type: string) => {
    const updated = tempFilters.propertyTypes.includes(type)
      ? tempFilters.propertyTypes.filter((t) => t !== type)
      : [...tempFilters.propertyTypes, type];
    setTempFilters({ ...tempFilters, propertyTypes: updated });
  };

  const toggleAmenity = (amenity: string) => {
    const updated = tempFilters.amenities.includes(amenity)
      ? tempFilters.amenities.filter((a) => a !== amenity)
      : [...tempFilters.amenities, amenity];
    setTempFilters({ ...tempFilters, amenities: updated });
  };

  return (
    <div className="bg-[#FAF8F5] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
          {/* Quick Filter Pills */}
          <button
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
              filters.priceRange[0] > 0 || filters.priceRange[1] < 1000
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white border-gray-300 hover:border-[#222222]'
            }`}
            onClick={() => setIsOpen(true)}
          >
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Price</span>
          </button>

          <button
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
              filters.propertyTypes.length > 0
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white border-gray-300 hover:border-[#222222]'
            }`}
            onClick={() => setIsOpen(true)}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Property Type</span>
            {filters.propertyTypes.length > 0 && (
              <span className="bg-white text-[#222222] text-xs font-semibold px-2 py-0.5 rounded-full">
                {filters.propertyTypes.length}
              </span>
            )}
          </button>

          <button
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
              filters.amenities.length > 0
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white border-gray-300 hover:border-[#222222]'
            }`}
            onClick={() => setIsOpen(true)}
          >
            <Wifi className="w-4 h-4" />
            <span className="text-sm font-medium">Amenities</span>
            {filters.amenities.length > 0 && (
              <span className="bg-white text-[#222222] text-xs font-semibold px-2 py-0.5 rounded-full">
                {filters.amenities.length}
              </span>
            )}
          </button>

          <button
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
              filters.instantBook
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white border-gray-300 hover:border-[#222222]'
            }`}
            onClick={() => {
              onFiltersChange({ ...filters, instantBook: !filters.instantBook });
            }}
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Instant Book</span>
          </button>

          {/* More Filters Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border bg-white border-gray-300 hover:border-[#222222] transition-all whitespace-nowrap ml-2">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-sm font-medium">More filters</span>
                {activeFilterCount > 0 && (
                  <span className="bg-[#FF385C] text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-2xl font-serif">Filters</SheetTitle>
              </SheetHeader>

              <div className="space-y-8 py-6">
                {/* Price Range */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Price Range</h3>
                  <div className="px-2">
                    <Slider
                      value={tempFilters.priceRange}
                      onValueChange={(value) =>
                        setTempFilters({ ...tempFilters, priceRange: value as [number, number] })
                      }
                      max={1000}
                      step={10}
                      className="mb-4"
                    />
                    <div className="flex justify-between text-sm text-text-secondary">
                      <span>${tempFilters.priceRange[0]}</span>
                      <span>${tempFilters.priceRange[1]}+</span>
                    </div>
                  </div>
                </div>

                {/* Property Types */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Property Type</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {propertyTypes.filter((t) => t !== 'All types').map((type) => (
                      <button
                        key={type}
                        onClick={() => togglePropertyType(type)}
                        className={`p-4 border rounded-xl text-left transition-all ${
                          tempFilters.propertyTypes.includes(type)
                            ? 'border-[#222222] bg-gray-50'
                            : 'border-gray-300 hover:border-[#222222]'
                        }`}
                      >
                        <span className="text-sm font-medium">{type}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Amenities</h3>
                  <div className="space-y-3">
                    {amenitiesList.map((amenity) => (
                      <label
                        key={amenity}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <Checkbox
                          checked={tempFilters.amenities.includes(amenity)}
                          onCheckedChange={() => toggleAmenity(amenity)}
                        />
                        <span className="text-sm font-medium group-hover:text-text-primary transition-colors">
                          {amenity}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Instant Book */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Booking Options</h3>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={tempFilters.instantBook}
                      onCheckedChange={(checked) =>
                        setTempFilters({ ...tempFilters, instantBook: checked as boolean })
                      }
                    />
                    <div>
                      <div className="text-sm font-medium">Instant Book</div>
                      <div className="text-xs text-text-secondary">
                        Book without waiting for host approval
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Footer */}
              <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 flex justify-between items-center">
                <button
                  onClick={handleReset}
                  className="text-sm font-medium underline hover:text-text-primary transition-colors"
                >
                  Clear all
                </button>
                <Button
                  onClick={handleApply}
                  className="bg-[#222222] hover:bg-[#000000] text-white px-8 py-6"
                >
                  Show results
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
