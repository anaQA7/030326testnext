import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Star, MapPin, Users, BedDouble, Bath, Award } from 'lucide-react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface QuickViewModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ property, isOpen, onClose }: QuickViewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property || !isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <div className="absolute inset-0 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Carousel */}
                <div className="relative aspect-square md:aspect-auto">
                  <img
                    src={property.images[currentImageIndex]}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Navigation Buttons */}
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Image Indicators */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {property.images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${
                              idx === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col">
                  {/* Header */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-3">
                      <h2 className="font-serif font-semibold text-3xl text-text-primary leading-tight pr-4">
                        {property.title}
                      </h2>
                      {property.host.isSuperhost && (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-pink-50 rounded-full">
                          <Award className="w-4 h-4 text-[#FF385C]" />
                          <span className="text-xs font-semibold text-[#FF385C]">Superhost</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{property.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
                        <span className="font-semibold text-text-primary">{property.rating}</span>
                        <span>({property.reviewCount} reviews)</span>
                      </div>
                    </div>

                    <div className="text-sm text-text-secondary">{property.type}</div>
                  </div>

                  {/* Property Stats */}
                  <div className="grid grid-cols-4 gap-4 mb-6 pb-6 border-b border-gray-200">
                    <div className="text-center">
                      <Users className="w-5 h-5 mx-auto mb-1 text-text-secondary" />
                      <div className="text-sm font-semibold text-text-primary">{property.maxGuests}</div>
                      <div className="text-xs text-text-secondary">Guests</div>
                    </div>
                    <div className="text-center">
                      <BedDouble className="w-5 h-5 mx-auto mb-1 text-text-secondary" />
                      <div className="text-sm font-semibold text-text-primary">{property.bedrooms}</div>
                      <div className="text-xs text-text-secondary">Bedrooms</div>
                    </div>
                    <div className="text-center">
                      <BedDouble className="w-5 h-5 mx-auto mb-1 text-text-secondary" />
                      <div className="text-sm font-semibold text-text-primary">{property.beds}</div>
                      <div className="text-xs text-text-secondary">Beds</div>
                    </div>
                    <div className="text-center">
                      <Bath className="w-5 h-5 mx-auto mb-1 text-text-secondary" />
                      <div className="text-sm font-semibold text-text-primary">{property.bathrooms}</div>
                      <div className="text-xs text-text-secondary">Baths</div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">About this place</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{property.description}</p>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6 flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-3">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.slice(0, 6).map((amenity) => (
                        <span
                          key={amenity}
                          className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-text-primary"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Host Info */}
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                    <img
                      src={property.host.avatar}
                      alt={property.host.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-semibold text-text-primary">
                        Hosted by {property.host.name}
                      </div>
                      {property.host.isSuperhost && (
                        <div className="text-xs text-text-secondary">Superhost</div>
                      )}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-semibold text-text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          ${property.price}
                        </span>
                        <span className="text-sm text-text-secondary">/ night</span>
                      </div>
                    </div>
                    <Button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white px-8 py-6 text-base font-semibold">
                      Reserve
                    </Button>
                  </div>

                  {property.instantBook && (
                    <div className="mt-4 text-center text-xs text-text-secondary">
                      ⚡ Instant Book available - No waiting for host approval
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
