import { Property } from '@/types/property';

interface MapViewProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export function MapView({ properties, onPropertyClick }: MapViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="relative w-full h-[600px] bg-gray-100 rounded-2xl overflow-hidden">
        {/* Map Background Image (Placeholder) */}
        <img
          src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1200&q=80"
          alt="Map"
          className="w-full h-full object-cover opacity-70"
        />

        {/* Property Markers */}
        <div className="absolute inset-0">
          {properties.map((property, idx) => {
            // Simple positioning algorithm for demo
            const left = 20 + (idx * 15) % 70;
            const top = 15 + (idx * 20) % 70;

            return (
              <button
                key={property.id}
                onClick={() => onPropertyClick(property)}
                className="absolute group"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                {/* Price Marker */}
                <div className="relative">
                  <div className="bg-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer border-2 border-[#222222]">
                    <span className="text-sm font-semibold text-text-primary">
                      ${property.price}
                    </span>
                  </div>

                  {/* Hover Card */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-white rounded-xl shadow-xl p-3 w-48">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-32 object-cover rounded-lg mb-2"
                      />
                      <div className="text-xs font-semibold text-text-primary line-clamp-1 mb-1">
                        {property.title}
                      </div>
                      <div className="text-xs text-text-secondary">{property.location}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs font-semibold">${property.price}</span>
                        <span className="text-xs text-text-secondary">/ night</span>
                      </div>
                    </div>
                    {/* Arrow */}
                    <div className="w-3 h-3 bg-white transform rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Map Controls Info */}
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg">
          <div className="text-xs text-text-secondary">
            <strong className="text-text-primary">{properties.length}</strong> properties shown
          </div>
        </div>

        <div className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg text-xs text-text-secondary">
          Click markers to view details
        </div>
      </div>
    </div>
  );
}
