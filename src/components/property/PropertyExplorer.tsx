import { useState, useEffect } from 'react';
import { Property, FilterOptions, SearchCriteria } from '@/types/property';
import { mockProperties } from '@/data/mockProperties';
import { HeroSearchBar } from './HeroSearchBar';
import { SearchModal } from './SearchModal';
import { FilterPills } from './FilterPills';
import { PropertyGrid } from './PropertyGrid';
import { QuickViewModal } from './QuickViewModal';
import { MapToggleFab } from './MapToggleFab';
import { MapView } from './MapView';

export function PropertyExplorer() {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    location: '',
    checkIn: null,
    checkOut: null,
    guests: 1,
  });

  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
    instantBook: false,
  });

  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>(mockProperties);
  const [loading, setLoading] = useState(false);

  // Filter properties based on search criteria and filters
  useEffect(() => {
    setLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      let filtered = [...mockProperties];

      // Filter by location
      if (searchCriteria.location) {
        filtered = filtered.filter((property) =>
          property.location.toLowerCase().includes(searchCriteria.location.toLowerCase())
        );
      }

      // Filter by price range
      filtered = filtered.filter(
        (property) =>
          property.price >= filters.priceRange[0] &&
          property.price <= filters.priceRange[1]
      );

      // Filter by property types
      if (filters.propertyTypes.length > 0) {
        filtered = filtered.filter((property) =>
          filters.propertyTypes.includes(property.type)
        );
      }

      // Filter by amenities
      if (filters.amenities.length > 0) {
        filtered = filtered.filter((property) =>
          filters.amenities.every((amenity) =>
            property.amenities.includes(amenity)
          )
        );
      }

      // Filter by instant book
      if (filters.instantBook) {
        filtered = filtered.filter((property) => property.instantBook);
      }

      // Filter by guests
      if (searchCriteria.guests > 0) {
        filtered = filtered.filter((property) => property.maxGuests >= searchCriteria.guests);
      }

      setDisplayedProperties(filtered);
      setLoading(false);
    }, 300);
  }, [searchCriteria, filters]);

  const handleSearch = (criteria: SearchCriteria) => {
    setSearchCriteria(criteria);
  };

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleCloseQuickView = () => {
    setSelectedProperty(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] relative grain-texture">
      {/* Hero Search Bar */}
      <HeroSearchBar
        onSearchClick={() => setIsSearchModalOpen(true)}
        searchCriteria={searchCriteria}
      />

      {/* Filter Pills */}
      <FilterPills filters={filters} onFiltersChange={setFilters} />

      {/* Content */}
      {showMap ? (
        <MapView
          properties={displayedProperties}
          onPropertyClick={handlePropertyClick}
        />
      ) : (
        <PropertyGrid
          properties={displayedProperties}
          onPropertyClick={handlePropertyClick}
          loading={loading}
        />
      )}

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        searchCriteria={searchCriteria}
        onSearch={handleSearch}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        property={selectedProperty}
        isOpen={!!selectedProperty}
        onClose={handleCloseQuickView}
      />

      {/* Map Toggle FAB */}
      <MapToggleFab showMap={showMap} onToggle={() => setShowMap(!showMap)} />

      {/* Results Counter */}
      {!loading && (
        <div className="fixed bottom-8 left-8 bg-white px-6 py-3 rounded-full shadow-lg">
          <span className="text-sm font-medium text-text-primary">
            {displayedProperties.length} {displayedProperties.length === 1 ? 'property' : 'properties'} found
          </span>
        </div>
      )}
    </div>
  );
}
