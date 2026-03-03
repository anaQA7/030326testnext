import { useState } from 'react';
import { Heart, Star, Award } from 'lucide-react';
import { Property } from '@/types/property';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
  index: number;
}

export function PropertyCard({ property, onClick, index }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (property.images.length > 1) {
      setCurrentImageIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrentImageIndex(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
      className="group cursor-pointer"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`relative overflow-hidden rounded-xl transition-all duration-200 ${
          isHovered ? 'shadow-[0_8px_24px_rgba(0,0,0,0.12)] scale-[1.02]' : 'shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
        }`}
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{
              filter: 'brightness(0.98)',
            }}
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/15"
            style={{
              background: 'radial-gradient(circle, transparent 40%, rgba(0,0,0,0.15) 100%)',
            }}
          />

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:scale-110 transition-transform z-10"
          >
            <motion.div
              animate={{ scale: isWishlisted ? [1, 1.3, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isWishlisted ? 'fill-[#FF385C] text-[#FF385C]' : 'text-[#222222]'
                }`}
              />
            </motion.div>
          </button>

          {/* Superhost Badge */}
          {property.host.isSuperhost && (
            <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1.5 bg-white rounded-full shadow-sm">
              <Award className="w-4 h-4 text-[#FF385C]" />
              <span className="text-xs font-semibold text-text-primary">Superhost</span>
            </div>
          )}

          {/* Instant Book Badge */}
          {property.instantBook && (
            <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white rounded-full shadow-sm">
              <span className="text-xs font-semibold text-text-primary">⚡ Instant Book</span>
            </div>
          )}

          {/* Image Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-1">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 bg-white">
          {/* Location & Rating */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-serif font-semibold text-[#222222] text-xl leading-tight mb-1 line-clamp-1">
                {property.title}
              </h3>
              <p className="text-sm text-text-secondary">{property.location}</p>
            </div>
            <div className="flex items-center gap-1 ml-2">
              <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
              <span className="text-sm font-semibold">{property.rating}</span>
              <span className="text-sm text-text-secondary">({property.reviewCount})</span>
            </div>
          </div>

          {/* Property Details */}
          <div className="text-sm text-text-secondary mb-3">
            {property.maxGuests} guests · {property.bedrooms} bedroom{property.bedrooms > 1 ? 's' : ''} · {property.beds} bed{property.beds > 1 ? 's' : ''} · {property.bathrooms} bath{property.bathrooms > 1 ? 's' : ''}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-semibold text-text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
              ${property.price}
            </span>
            <span className="text-sm text-text-secondary">/ night</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
