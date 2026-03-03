import { Map, Grid3x3 } from 'lucide-react';

interface MapToggleFabProps {
  showMap: boolean;
  onToggle: () => void;
}

export function MapToggleFab({ showMap, onToggle }: MapToggleFabProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-6 py-4 bg-[#222222] text-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:bg-[#000000] hover:scale-105 transition-all duration-200"
    >
      {showMap ? (
        <>
          <Grid3x3 className="w-5 h-5" />
          <span className="font-medium">Show list</span>
        </>
      ) : (
        <>
          <Map className="w-5 h-5" />
          <span className="font-medium">Show map</span>
        </>
      )}
    </button>
  );
}
