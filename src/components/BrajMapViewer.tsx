import React from 'react';
import { LocationPoint, PresenceStatus } from '../types';
import { BRAJ_LANDMARKS } from '../data/brajLocations';
import { MapPin, Navigation, Info } from 'lucide-react';

interface BrajMapViewerProps {
  activeLandmark?: LocationPoint;
  sightingPoints?: Array<{
    location: LocationPoint;
    presence: PresenceStatus;
    timestamp: string;
    label: string;
  }>;
  onSelectLandmark?: (landmark: LocationPoint) => void;
  interactive?: boolean;
}

export const BrajMapViewer: React.FC<BrajMapViewerProps> = ({
  activeLandmark,
  sightingPoints = [],
  onSelectLandmark,
  interactive = true,
}) => {
  // Normalize coordinates for SVG canvas (Mathura/Vrindavan bounding box: lat 27.42 to 27.68, lng 77.35 to 77.75)
  const minLat = 27.42;
  const maxLat = 27.68;
  const minLng = 77.35;
  const maxLng = 77.75;

  const toSvgCoords = (lat: number, lng: number) => {
    // x from lng, y from inverted lat
    const x = ((lng - minLng) / (maxLng - minLng)) * 540 + 30;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 360 + 20;
    return { x, y };
  };

  return (
    <div className="bg-[#fbf9f4] border border-[#e6decb] rounded-lg p-4 relative overflow-hidden">
      <div className="flex items-center justify-between mb-3 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 font-medium text-slate-800">
          <Navigation className="w-3.5 h-3.5 text-orange-600" />
          <span>Braj Holy Pilgrim Map (Vrindavan · Mathura · Govardhan)</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded">
          <Info className="w-3 h-3 text-amber-600" />
          <span>Historical Sighting Points · Not Continuous GPS</span>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] bg-[#f5efe2] rounded border border-[#dfd5be] overflow-hidden select-none">
        <svg viewBox="0 0 600 400" className="w-full h-full">
          <defs>
            {/* River Yamuna Gradient */}
            <linearGradient id="yamunaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Background grid markings */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ebe1cd" strokeWidth="0.7" />
          </pattern>
          <rect width="600" height="400" fill="url(#grid)" />

          {/* Yamuna River Curve winding from Vrindavan past Mathura and Gokul */}
          <path
            d="M 450,10 Q 480,90 470,140 T 465,220 T 475,270 T 520,380"
            fill="none"
            stroke="url(#yamunaGrad)"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <text x="495" y="150" fill="#0284c7" fontSize="10" fontStyle="italic" opacity="0.7">
            Yamuna River (यमुना)
          </text>

          {/* Region Boundaries / Labels */}
          <text x="350" y="80" fill="#78350f" fontSize="13" fontWeight="bold" opacity="0.6">
            VRINDAVAN (वृन्दावन)
          </text>
          <text x="370" y="240" fill="#78350f" fontSize="13" fontWeight="bold" opacity="0.6">
            MATHURA (मथुरा)
          </text>
          <text x="120" y="220" fill="#78350f" fontSize="12" fontWeight="bold" opacity="0.6">
            GOVARDHAN (गोवर्धन)
          </text>
          <text x="50" y="70" fill="#78350f" fontSize="12" fontWeight="bold" opacity="0.6">
            BARSANA (बरसाना)
          </text>
          <text x="470" y="340" fill="#78350f" fontSize="11" fontWeight="bold" opacity="0.6">
            GOKUL (गोकुल)
          </text>

          {/* Connecting trail lines between sightings if multiple */}
          {sightingPoints.length > 1 && (
            <path
              d={sightingPoints
                .map((pt, idx) => {
                  const { x, y } = toSvgCoords(pt.location.lat, pt.location.lng);
                  return `${idx === 0 ? 'M' : 'L'} ${x},${y}`;
                })
                .join(' ')}
              fill="none"
              stroke="#ea580c"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              opacity="0.8"
            />
          )}

          {/* Fixed Braj Landmarks */}
          {BRAJ_LANDMARKS.map((lm) => {
            const { x, y } = toSvgCoords(lm.lat, lm.lng);
            const isSelected = activeLandmark?.landmarkId === lm.landmarkId;
            return (
              <g
                key={lm.landmarkId}
                className={interactive ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}
                onClick={() => onSelectLandmark && onSelectLandmark(lm)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 6 : 4}
                  fill={isSelected ? '#ea580c' : '#94a3b8'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text
                  x={x + 7}
                  y={y + 3}
                  fontSize="9"
                  fill={isSelected ? '#c2410c' : '#475569'}
                  fontWeight={isSelected ? 'bold' : 'normal'}
                >
                  {lm.landmarkName.split('(')[0]}
                </text>
              </g>
            );
          })}

          {/* Specific Sighting Trail Overlays */}
          {sightingPoints.map((pt, idx) => {
            const { x, y } = toSvgCoords(pt.location.lat, pt.location.lng);
            const isPresent = pt.presence === 'yes';
            const color = isPresent ? '#16a34a' : '#d97706';

            return (
              <g key={`sighting-${idx}`} className="animate-fade-in">
                <circle cx={x} cy={y} r="10" fill={color} opacity="0.2" />
                <circle cx={x} cy={y} r="5" fill={color} stroke="#fff" strokeWidth="1.5" />
                <rect
                  x={x - 30}
                  y={y - 22}
                  width="70"
                  height="14"
                  rx="3"
                  fill="#1e1b4b"
                  opacity="0.9"
                />
                <text
                  x={x + 5}
                  y={y - 12}
                  fill="#ffffff"
                  fontSize="7.5"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {pt.label} ({isPresent ? 'Present' : 'Left'})
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm border border-slate-200 px-2 py-1.5 rounded text-[10px] text-slate-700 flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>Currently Present</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>Person Left Spot</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            <span>Temple / Shrine</span>
          </div>
        </div>
      </div>
    </div>
  );
};
