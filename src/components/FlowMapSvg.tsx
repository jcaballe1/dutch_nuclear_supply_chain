import React, { useId } from 'react';
import { HUBS, FLOW_TRACKS, HubData, FlowTrack } from '../data/nuclearData';
import { EUROPE_MAP_ICON, NETHERLANDS_MAP_ICON } from '../data/mapGeometry';

interface FlowMapSvgProps {
  selectedHub: string | null;
  hoveredHub: string | null;
  selectedTrack: string | null;
  activeFlowFilter: 'all' | 'fuel' | 'electricity' | 'waste' | 'medical';
  animationState: 'running' | 'paused' | 'fast';
  onHoverHub: (hubId: string | null) => void;
  onSelectHub: (hubId: string) => void;
  onSelectTrack: (trackId: string | null) => void;
  highlightedHubs?: string[];
  highlightedTracks?: string[];
}

const HFR_RIB_ANGLES = [-72, -50, -26, 0, 26, 50, 72];

const LANES = [
  { x: 10, title: 'UPSTREAM', subtitle: 'Global supply, enrichment & fuel fabrication' },
  { x: 440, title: 'MIDSTREAM', subtitle: 'Generation & irradiation' },
  { x: 870, title: 'DOWNSTREAM', subtitle: 'Outputs, medicine & waste stewardship' },
];

export const FlowMapSvg: React.FC<FlowMapSvgProps> = ({
  selectedHub,
  hoveredHub,
  selectedTrack,
  activeFlowFilter,
  animationState,
  onHoverHub,
  onSelectHub,
  onSelectTrack,
  highlightedHubs,
  highlightedTracks,
}) => {
  const activeFocus = hoveredHub || selectedHub;

  const isTrackConnectedToHub = (track: FlowTrack, hubId: string | null) => {
    if (!hubId) return false;
    return track.sourceId === hubId || track.targetId === hubId;
  };

  const isTrackVisible = (track: FlowTrack) =>
    activeFlowFilter === 'all' ||
    track.flowType === activeFlowFilter ||
    // Guided-story chapters always show their own pathways, even across flow types
    !!highlightedTracks?.includes(track.id);

  const getTrackStatus = (track: FlowTrack) => {
    if (!isTrackVisible(track)) {
      return 'hidden';
    }

    if (highlightedTracks && highlightedTracks.length > 0) {
      return highlightedTracks.includes(track.id) ? 'highlighted' : 'dimmed';
    }

    if (!activeFocus && !selectedTrack) {
      return 'normal';
    }

    if (selectedTrack === track.id) {
      return 'highlighted';
    }

    if (activeFocus && isTrackConnectedToHub(track, activeFocus)) {
      return 'highlighted';
    }

    return 'dimmed';
  };

  const getHubStatus = (hub: HubData) => {
    if (highlightedHubs && highlightedHubs.length > 0) {
      return highlightedHubs.includes(hub.id) ? 'highlighted' : 'dimmed';
    }

    if (!activeFocus && !selectedTrack) {
      return 'normal';
    }

    if (activeFocus === hub.id) {
      return 'highlighted';
    }

    if (selectedTrack) {
      const track = FLOW_TRACKS.find(t => t.id === selectedTrack);
      if (track && isTrackVisible(track) && (track.sourceId === hub.id || track.targetId === hub.id)) {
        return 'highlighted';
      }
    }

    if (activeFocus) {
      const isConnected = FLOW_TRACKS.some(
        t => isTrackVisible(t) &&
             ((t.sourceId === activeFocus && t.targetId === hub.id) ||
              (t.targetId === activeFocus && t.sourceId === hub.id))
      );
      if (isConnected) return 'highlighted';
    }

    return 'dimmed';
  };

  const getFlowClass = (track: FlowTrack) => {
    if (animationState === 'paused') return '';
    switch (track.flowType) {
      case 'fuel':
        return 'flow-line-fuel';
      case 'electricity':
        return 'flow-line-power';
      case 'waste':
        return 'flow-line-waste';
      case 'medical':
        return track.route === 'cyclotron' ? 'flow-line-cyclotron' : 'flow-line-medical';
      default:
        return 'flow-line-fuel';
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 1290 790"
        className="w-full h-full select-none max-w-full max-h-[calc(100vh-13rem)] min-h-[360px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Architectural Drafting Grid */}
          <pattern id="svg-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(15, 23, 42, 0.045)" strokeWidth="1" />
          </pattern>

          {/* Crisp Architectural Card Drop Shadow */}
          <filter id="shadow-card" x="-8%" y="-8%" width="116%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.07" />
          </filter>

          <filter id="shadow-card-active" x="-12%" y="-12%" width="124%" height="128%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.14" />
          </filter>

          {/* Custom Arrow Markers */}
          <marker id="arrow-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7" />
          </marker>
          <marker id="arrow-gold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ca8a04" />
          </marker>
          <marker id="arrow-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ea580c" />
          </marker>
          <marker id="arrow-violet" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed" />
          </marker>
          <marker id="arrow-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#db2777" />
          </marker>

          {/* Linear Gradients for Isometric Facets (Daylight Architectural Palette) */}
          <linearGradient id="grad-centrifuge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="grad-hfr-shell" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d9ceb2" />
            <stop offset="35%" stopColor="#f7f1e1" />
            <stop offset="65%" stopColor="#f3ead7" />
            <stop offset="100%" stopColor="#cfc3a4" />
          </linearGradient>

          <radialGradient id="grad-epz-dome" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#eef2f7" />
            <stop offset="100%" stopColor="#c3ccd8" />
          </radialGradient>

        </defs>

        {/* Ambient Drafting Grid Canvas */}
        <rect width="1290" height="790" fill="url(#svg-grid)" />

        {/* Swimlane backdrop: Upstream -> Midstream -> Downstream */}
        <g>
          {LANES.map((lane, i) => (
            <g key={lane.title}>
              <rect x={lane.x} y="8" width="410" height="774" rx="16" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
              <text x={lane.x + 20} y="30" fill="#1e293b" fontSize="12" fontWeight="700" letterSpacing="1.4" fontFamily="JetBrains Mono, monospace">
                {lane.title}
              </text>
              <text x={lane.x + 20} y="45" fill="#64748b" fontSize="10.5" fontWeight="500">
                {lane.subtitle}
              </text>
              {i < LANES.length - 1 && (
                <path d={`M ${lane.x + 417} 24 L ${lane.x + 427} 30 L ${lane.x + 417} 36`} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </g>
          ))}

          {/* Midstream tracks */}
          <rect x="452" y="60" width="386" height="208" rx="12" fill="#ffffff" fillOpacity="0.7" stroke="#fde68a" strokeWidth="1" strokeDasharray="4 3" />
          <text x="466" y="76" fill="#a16207" fontSize="10" fontWeight="700" letterSpacing="0.8" fontFamily="JetBrains Mono, monospace">
            TRACK A · POWER GENERATION
          </text>
          <rect x="452" y="322" width="386" height="450" rx="12" fill="#ffffff" fillOpacity="0.7" stroke="#ddd6fe" strokeWidth="1" strokeDasharray="4 3" />
          <text x="466" y="338" fill="#6d28d9" fontSize="10" fontWeight="700" letterSpacing="0.8" fontFamily="JetBrains Mono, monospace">
            TRACK B · MEDICAL ISOTOPES
          </text>
          <line x1="470" y1="555" x2="820" y2="555" stroke="#db2777" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 4" />
          <text x="645" y="573" fill="#be185d" fontSize="10" fontWeight="700" letterSpacing="0.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
            SEPARATE CYCLOTRON ROUTE · NO REACTOR
          </text>
        </g>

        {/* ============================================================== */}
        {/* FLOW TRACKS (VECTORS) LAYER                                   */}
        {/* ============================================================== */}
        <g id="flow-tracks-layer">
          {FLOW_TRACKS.map(track => {
            const status = getTrackStatus(track);
            if (status === 'hidden') return null;

            const isHighlighted = status === 'highlighted';
            const isDimmed = status === 'dimmed';
            const flowClass = getFlowClass(track);

            return (
              <g
                key={track.id}
                className={`track-group cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                onClick={() => onSelectTrack(selectedTrack === track.id ? null : track.id)}
              >
                {/* Wider invisible stroke for easy mouse hovering/clicking */}
                <path
                  d={track.pathD}
                  stroke="transparent"
                  strokeWidth="24"
                  fill="none"
                />

                {/* White halo keeps crossings readable */}
                <path d={track.pathD} stroke="#ffffff" strokeWidth="9" strokeOpacity="0.9" fill="none" />

                {/* Background Guide Rail */}
                <path
                  d={track.pathD}
                  stroke={track.color}
                  strokeWidth={isHighlighted ? '5' : '3.5'}
                  strokeOpacity={isHighlighted ? '0.28' : '0.16'}
                  fill="none"
                />

                {/* Animated Pulsing Stream */}
                <path
                  d={track.pathD}
                  stroke={track.color}
                  strokeWidth={isHighlighted ? '3.5' : '2.5'}
                  strokeLinecap={track.route === 'cyclotron' ? 'round' : undefined}
                  fill="none"
                  className={flowClass}
                  markerEnd={`url(#${track.markerId})`}
                />
              </g>
            );
          })}
        </g>

        {/* Track labels drawn above every line, so crossing paths never hide a label */}
        <g id="flow-labels-layer">
          {FLOW_TRACKS.map(track => {
            const status = getTrackStatus(track);
            if (status === 'hidden') return null;
            const isHighlighted = status === 'highlighted';

            return (
              <g
                key={track.id}
                className={`track-group cursor-pointer ${status === 'dimmed' ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                onClick={() => onSelectTrack(selectedTrack === track.id ? null : track.id)}
              >
                {renderTrackLabel(track, isHighlighted)}
              </g>
            );
          })}
        </g>

        {/* ============================================================== */}
        {/* PERIPHERAL / GLOBAL & EUROPEAN HUBS                            */}
        {/* ============================================================== */}

        {/* 1. Global Uranium & Conversion (Top-Left: World Cartographic Icon) */}
        {renderPeripheralNode(
          HUBS['global-uranium'],
          getHubStatus(HUBS['global-uranium']),
          onHoverHub,
          onSelectHub,
          (
            <g transform="translate(14, 16)">
              <rect x="0" y="0" width="44" height="44" rx="10" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.2" />
              {/* World Meridian & Continents Silhouette */}
              <circle cx="22" cy="22" r="15" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.3" />
              <ellipse cx="22" cy="22" rx="7" ry="15" fill="none" stroke="#0284c7" strokeWidth="0.9" strokeDasharray="2 1.5" />
              <line x1="7" y1="22" x2="37" y2="22" stroke="#0284c7" strokeWidth="0.9" />
              {/* Stylized Continent Shapes (North America / Eurasia / Australia) */}
              <path d="M 11 15 Q 15 13 18 16 L 16 20 Q 12 19 11 15 Z" fill="#0284c7" fillOpacity="0.65" />
              <path d="M 24 13 Q 30 13 33 17 L 30 22 Q 25 21 24 16 Z" fill="#0284c7" fillOpacity="0.65" />
              <path d="M 28 26 Q 32 26 33 29 L 29 31 Z" fill="#0284c7" fillOpacity="0.85" />
              {/* Origin Nodes (Canada, Kazakhstan, Australia) */}
              <circle cx="14" cy="16" r="2" fill="#0369a1" stroke="#ffffff" strokeWidth="0.8" />
              <circle cx="29" cy="17" r="2" fill="#0369a1" stroke="#ffffff" strokeWidth="0.8" />
              <circle cx="30" cy="28" r="2" fill="#0369a1" stroke="#ffffff" strokeWidth="0.8" />
            </g>
          )
        )}

        {/* 2. European Fuel Cycle Partners (Top-Right: Custom Map of Western Europe) */}
        {renderPeripheralNode(
          HUBS['foreign-fabricators'],
          getHubStatus(HUBS['foreign-fabricators']),
          onHoverHub,
          onSelectHub,
          (
            <MapIcon
              geometry={EUROPE_MAP_ICON}
              frameFill="#f0f9ff"
              frameStroke="#bae6fd"
              landFill="#e0f2fe"
              landStroke="#7dd3fc"
              highlightFill="#38bdf8"
              pinFill="#0369a1"
            />
          )
        )}

        {/* 3. Global Healthcare (Middle-Left: Clinical Radiopharmacy Shield & Vial Vector) */}
        {renderPeripheralNode(
          HUBS['healthcare'],
          getHubStatus(HUBS['healthcare']),
          onHoverHub,
          onSelectHub,
          (
            <g transform="translate(14, 16)">
              <rect x="0" y="0" width="44" height="44" rx="10" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1.2" />
              {/* Isotope Lead-Shielded Generator Cylinder & Medical Cross */}
              <rect x="13" y="12" width="18" height="23" rx="3" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.4" />
              <rect x="16" y="8" width="12" height="4" rx="1" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1.2" />
              {/* Precision Medical Cross inside Vial */}
              <path d="M 22 17 L 22 27 M 17 22 L 27 22" stroke="#6d28d9" strokeWidth="2.2" strokeLinecap="round" />
              {/* Orbital Electron Ring */}
              <ellipse cx="22" cy="23" rx="16" ry="6" fill="none" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="2 2" transform="rotate(-22 22 23)" />
            </g>
          )
        )}

        {/* 4. Dutch National Power Grid (Middle-Right: Custom Map of the Netherlands + 380kV Grid) */}
        {renderPeripheralNode(
          HUBS['grid'],
          getHubStatus(HUBS['grid']),
          onHoverHub,
          onSelectHub,
          (
            <MapIcon
              geometry={NETHERLANDS_MAP_ICON}
              frameFill="#fffbeb"
              frameStroke="#fde68a"
              landFill="#fef3c7"
              landStroke="#fcd34d"
              highlightFill="#fbbf24"
              pinFill="#a16207"
            />
          )
        )}

        {/* 5. Dutch cyclotron network (accelerator route, independent of Petten) */}
        {renderPeripheralNode(
          HUBS['cyclotron-network'],
          getHubStatus(HUBS['cyclotron-network']),
          onHoverHub,
          onSelectHub,
          (
            <g transform="translate(14, 16)">
              <rect x="0" y="0" width="44" height="44" rx="10" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1.2" />
              {/* Cyclotron dees with spiral particle path */}
              <circle cx="22" cy="22" r="15" fill="#fce7f3" stroke="#db2777" strokeWidth="1.3" />
              <line x1="22" y1="7" x2="22" y2="37" stroke="#db2777" strokeWidth="1.1" />
              <path d="M 22 22 a 2 2 0 0 1 4 0 a 4 4 0 0 1 -8 0 a 6 6 0 0 1 12 0 a 8 8 0 0 1 -16 0 a 10 10 0 0 1 20 0" fill="none" stroke="#be185d" strokeWidth="1.1" />
              <circle cx="32" cy="22" r="2" fill="#be185d" stroke="#ffffff" strokeWidth="0.8" />
            </g>
          )
        )}

        {/* 6. Curium Petten (Bottom-Left: processing step after HFR irradiation, same campus) */}
        {renderPeripheralNode(
          HUBS['curium-petten'],
          getHubStatus(HUBS['curium-petten']),
          onHoverHub,
          onSelectHub,
          (
            <g transform="translate(14, 16)">
              <rect x="0" y="0" width="44" height="44" rx="10" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1.2" />
              {/* Isometric hot-cell block */}
              <polygon points="8,16 22,9 36,16 22,23" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1" strokeLinejoin="round" />
              <polygon points="8,16 22,23 22,37 8,30" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1" strokeLinejoin="round" />
              <polygon points="22,23 36,16 36,30 22,37" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="1" strokeLinejoin="round" />
              <rect x="12" y="24" width="6" height="4" rx="1" fill="#f5f3ff" />
            </g>
          )
        )}

        {/* ============================================================== */}
        {/* 4 MAIN DUTCH HUBS (ARCHITECTURAL ISOMETRIC VECTOR DIAGRAMS)    */}
        {/* ============================================================== */}

        {/* HUB 1: URENCO ALMELO */}
        {renderUrencoHub(
          HUBS['urenco'],
          getHubStatus(HUBS['urenco']),
          onHoverHub,
          onSelectHub
        )}

        {/* HUB 2: NRG PALLAS PETTEN */}
        {renderNrgHub(
          HUBS['nrg-pallas'],
          getHubStatus(HUBS['nrg-pallas']),
          onHoverHub,
          onSelectHub
        )}

        {/* HUB 3: EPZ BORSSELE */}
        {renderEpzHub(
          HUBS['epz'],
          getHubStatus(HUBS['epz']),
          onHoverHub,
          onSelectHub
        )}

        {/* HUB 4: COVRA HABOG VAULT */}
        {renderCovraHub(
          HUBS['covra'],
          getHubStatus(HUBS['covra']),
          onHoverHub,
          onSelectHub
        )}

      </svg>
    </div>
  );
};

// =========================================================================
// HELPER RENDERERS FOR CRISP ARCHITECTURAL ISOMETRIC HUBS
// =========================================================================

function wrapLines(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(' ')) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Rough rendered width of a label in the body sans-serif at 10.5px / weight 600.
 * Per-character classes are close enough to size the label pill without measuring the DOM.
 */
function estimateLabelWidth(text: string): number {
  let w = 0;
  for (const ch of text) {
    if (ch === ' ') w += 3;
    else if (/[A-Z]/.test(ch)) w += 7.2;
    else if (/[a-z]/.test(ch)) w += 5.7;
    else if (/[0-9]/.test(ch)) w += 6.1;
    else if ('➔&'.includes(ch)) w += 9;
    else w += 4.5;
  }
  return w;
}

function renderTrackLabel(track: FlowTrack, isHighlighted: boolean) {
  const width = Math.round(estimateLabelWidth(track.label) + 20);
  // The darker shade of the flow colour keeps label text readable on white
  const textColor = isHighlighted ? '#0f172a' : track.glowColor;

  return (
    <g transform={`translate(${track.labelX}, ${track.labelY})`}>
      <rect
        x={-width / 2}
        y="-11"
        width={width}
        height="21"
        rx="10.5"
        fill="#ffffff"
        fillOpacity="0.97"
        stroke={isHighlighted ? track.color : '#d6d3d1'}
        strokeWidth={isHighlighted ? '1.5' : '1'}
      />
      <text
        x="0"
        y="3.5"
        fill={textColor}
        fontSize="10.5"
        fontWeight="600"
        textAnchor="middle"
      >
        {track.label}
      </text>
    </g>
  );
}

type MapGeometry = {
  viewBox: string;
  paths: readonly { name: string; highlighted: boolean; d: string }[];
  pins: readonly { name: string; x: number; y: number }[];
};

interface MapIconProps {
  geometry: MapGeometry;
  frameFill: string;
  frameStroke: string;
  landFill: string;
  landStroke: string;
  highlightFill: string;
  pinFill: string;
}

/** Draws a generated country map inside the 44×44 card icon frame. */
function MapIcon({ geometry, frameFill, frameStroke, landFill, landStroke, highlightFill, pinFill }: MapIconProps) {
  const clipId = useId();
  const sourceSize = parseFloat(geometry.viewBox.split(' ')[2]);
  const scale = 40 / sourceSize;
  return (
    <g transform="translate(14, 16)">
      <defs>
        <clipPath id={clipId}>
          <rect x="2" y="2" width="40" height="40" rx="6" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width="44" height="44" rx="10" fill={frameFill} stroke={frameStroke} strokeWidth="1.2" />
      <g clipPath={`url(#${clipId})`}>
        <g transform={`translate(2, 2) scale(${scale})`}>
          {geometry.paths.map((p) => (
            <path
              key={p.name}
              d={p.d}
              fill={p.highlighted ? highlightFill : landFill}
              stroke={p.highlighted ? pinFill : landStroke}
              strokeWidth={p.highlighted ? 1.6 : 0.8}
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          ))}
          {geometry.pins.map((p) => (
            <circle key={p.name} cx={p.x} cy={p.y} r="9" fill={pinFill} stroke="#ffffff" strokeWidth="2.5" />
          ))}
        </g>
      </g>
    </g>
  );
}

function renderPeripheralNode(
  hub: HubData,
  status: 'normal' | 'highlighted' | 'dimmed',
  onHover: (id: string | null) => void,
  onSelect: (id: string) => void,
  icon: React.ReactNode
) {
  const { x, y, width, height } = hub.coordinates;
  const isDimmed = status === 'dimmed';
  const isHighlighted = status === 'highlighted';

  // Text area runs from x=66 to the right card padding; char widths approximate the rendered font
  const textAreaWidth = width - 76;
  const nameLines = wrapLines(hub.name, Math.floor(textAreaWidth / 7.2));
  const nameStartY = 30 - (nameLines.length - 1) * 6.5;
  const locationStartY = nameStartY + (nameLines.length - 1) * 13 + 17;
  const locationLines = wrapLines(hub.location, Math.floor(textAreaWidth / 5.8));

  return (
    <g
      key={hub.id}
      id={`node-${hub.id}`}
      className={`peripheral-node cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover(hub.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(hub.id)}
    >
      {/* Clean White Card Surface */}
      <rect
        width={width}
        height={height}
        rx="12"
        fill="#ffffff"
        stroke={isHighlighted ? hub.color : '#cbd5e1'}
        strokeWidth={isHighlighted ? '2.2' : '1.2'}
        filter={isHighlighted ? 'url(#shadow-card-active)' : 'url(#shadow-card)'}
      />

      {/* Top Color Accent Strip */}
      <path
        d={`M 0 12 Q 0 0 12 0 L ${width - 12} 0 Q ${width} 0 ${width} 12 L ${width} 4 L 0 4 Z`}
        fill={hub.color}
      />

      {/* Custom Cartographic / Technical Icon */}
      {icon}

      {/* Text Info (Non-overlapping, generous measure) */}
      {nameLines.map((line, i) => (
        <text key={`name-${i}`} x="66" y={nameStartY + i * 13} fill="#0f172a" fontSize="12" fontWeight="700">
          {line}
        </text>
      ))}
      {locationLines.map((line, i) => (
        <text key={`location-${i}`} x="66" y={locationStartY + i * 12} fill="#334155" fontSize="10.5" fontWeight="500">
          {line}
        </text>
      ))}

      {/* Bottom Technical Metadata Line (Unboxed clean divider) */}
      <line x1="14" y1="70" x2={width - 14} y2="70" stroke="#e2e8f0" strokeWidth="1" />
      <text x="14" y="88" fill={hub.strokeColor} fontSize="10.5" fontWeight="600">
        {hub.tag}
      </text>
    </g>
  );
}

// HUB 1: URENCO ALMELO
function renderUrencoHub(
  hub: HubData,
  status: 'normal' | 'highlighted' | 'dimmed',
  onHover: (id: string | null) => void,
  onSelect: (id: string) => void
) {
  const { x, y, width, height } = hub.coordinates;
  const isDimmed = status === 'dimmed';
  const isHighlighted = status === 'highlighted';

  return (
    <g
      key={hub.id}
      id={`hub-${hub.id}`}
      className={`hub-node cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover(hub.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(hub.id)}
    >
      {/* Card Base */}
      <rect
        width={width}
        height={height}
        rx="14"
        fill="#ffffff"
        stroke={isHighlighted ? '#0284c7' : '#94a3b8'}
        strokeWidth={isHighlighted ? '2.5' : '1.2'}
        filter={isHighlighted ? 'url(#shadow-card-active)' : 'url(#shadow-card)'}
      />

      {/* Top Architectural Header Strip */}
      {/* Top colour accent, matching the smaller cards */}
      <path d={`M 0 14 Q 0 0 14 0 L ${width - 14} 0 Q ${width} 0 ${width} 14 L ${width} 4 L 0 4 Z`} fill={hub.color} />

      {/* ISOMETRIC CENTRIFUGE CASCADE ART */}
      <g transform="translate(28, 20)">
        {/* Isometric Platform Plinth */}
        <polygon points="12,62 86,28 160,62 86,96" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />

        {/* Centrifuges Array (TC-12 / TC-21 ultracentrifuge cylinders) */}
        <g transform="translate(42, 20)">
          <rect x="0" y="8" width="14" height="34" rx="2" fill="url(#grad-centrifuge)" stroke="#0369a1" strokeWidth="1" />
          <ellipse cx="7" cy="8" rx="7" ry="3.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="7" y1="2" x2="7" y2="8" stroke="#0284c7" strokeWidth="1.2" />
        </g>

        <g transform="translate(68, 8)">
          <rect x="0" y="8" width="14" height="38" rx="2" fill="url(#grad-centrifuge)" stroke="#0369a1" strokeWidth="1" />
          <ellipse cx="7" cy="8" rx="7" ry="3.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="7" y1="2" x2="7" y2="8" stroke="#0284c7" strokeWidth="1.2" />
        </g>

        <g transform="translate(86, 26)">
          <rect x="0" y="8" width="14" height="34" rx="2" fill="url(#grad-centrifuge)" stroke="#0369a1" strokeWidth="1" />
          <ellipse cx="7" cy="8" rx="7" ry="3.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="7" y1="2" x2="7" y2="8" stroke="#0284c7" strokeWidth="1.2" />
        </g>

        <g transform="translate(112, 14)">
          <rect x="0" y="8" width="14" height="36" rx="2" fill="url(#grad-centrifuge)" stroke="#0369a1" strokeWidth="1" />
          <ellipse cx="7" cy="8" rx="7" ry="3.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="7" y1="2" x2="7" y2="8" stroke="#0284c7" strokeWidth="1.2" />
        </g>

        {/* Interconnecting Gas UF6 Headers (Manifold Tubes) */}
        <path d="M 49 22 L 75 10 L 93 28 L 119 16" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* 48Y Steel Feed Cylinder */}
        <g transform="translate(132, 56)">
          <ellipse cx="14" cy="8" rx="10" ry="4.5" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
          <path d="M 4 8 L 4 18 A 10 4.5 0 0 0 24 18 L 24 8 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="0.9" />
        </g>
      </g>

      {/* Hub Typography */}
      <line x1="16" y1={height - 46} x2={width - 16} y2={height - 46} stroke="#f1f5f9" strokeWidth="1" />
      <text x={width / 2} y={height - 27} fill="#0f172a" fontSize="14" fontWeight="700" textAnchor="middle">
        Urenco Nederland
      </text>
      <text x={width / 2} y={height - 11} fill="#0369a1" fontSize="11" fontWeight="600" textAnchor="middle">
        Almelo · 5,000 tSWU/yr
      </text>
    </g>
  );
}

// HUB 2: NRG PALLAS PETTEN
function renderNrgHub(
  hub: HubData,
  status: 'normal' | 'highlighted' | 'dimmed',
  onHover: (id: string | null) => void,
  onSelect: (id: string) => void
) {
  const { x, y, width, height } = hub.coordinates;
  const isDimmed = status === 'dimmed';
  const isHighlighted = status === 'highlighted';

  return (
    <g
      key={hub.id}
      id={`hub-${hub.id}`}
      className={`hub-node cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover(hub.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(hub.id)}
    >
      <rect
        width={width}
        height={height}
        rx="14"
        fill="#ffffff"
        stroke={isHighlighted ? '#7c3aed' : '#94a3b8'}
        strokeWidth={isHighlighted ? '2.5' : '1.2'}
        filter={isHighlighted ? 'url(#shadow-card-active)' : 'url(#shadow-card)'}
      />

      {/* Top colour accent, matching the smaller cards */}
      <path d={`M 0 14 Q 0 0 14 0 L ${width - 14} 0 Q ${width} 0 ${width} 14 L ${width} 4 L 0 4 Z`} fill={hub.color} />

      {/* HFR PETTEN: rounded, rib-banded containment with railing ring, NRG office block and annex */}
      <g transform="translate(14, 18)">
        <rect x="0" y="90" width="202" height="6" rx="3" fill="#dfe7d3" />

        {/* Low glazed annex (right) with red bands */}
        <rect x="166" y="66" width="36" height="24" fill="#e8d9b0" stroke="#a8977c" strokeWidth="0.8" />
        <rect x="166" y="66" width="36" height="2.5" fill="#b91c1c" />
        <rect x="166" y="78" width="36" height="2" fill="#b91c1c" />
        {[171, 181, 191].map(x => (
          <g key={x}>
            <rect x={x} y="70" width="6" height="7" fill="#64748b" opacity="0.75" />
            <rect x={x} y="82" width="6" height="7" fill="#64748b" opacity="0.75" />
          </g>
        ))}

        {/* Rounded reactor containment: cylinder shaded around its axis plus shallow ribbed dome */}
        <rect x="72" y="30" width="96" height="60" fill="url(#grad-hfr-shell)" stroke="#b9ae92" strokeWidth="1" />
        <path d="M 72 30 C 72 14, 96 8, 120 8 C 144 8, 168 14, 168 30 Z" fill="url(#grad-hfr-shell)" stroke="#b9ae92" strokeWidth="1" />
        {HFR_RIB_ANGLES.map(deg => {
          const sin = Math.sin((deg * Math.PI) / 180);
          const x = 120 + 48 * sin;
          const w = 1.1 + 2.6 * Math.abs(sin);
          return (
            <g key={deg} stroke="#57534e" strokeWidth={w} fill="none" strokeLinecap="butt">
              <line x1={x} y1="32" x2={x} y2="90" />
              <path d={`M ${x} 30 Q ${120 + (x - 120) * 0.85} 13, ${120 + (x - 120) * 0.3} 8.5`} />
            </g>
          );
        })}

        {/* Railing ring around the dome base */}
        <rect x="66" y="28" width="108" height="6" fill="#ffffff" fillOpacity="0.35" stroke="#3f3f46" strokeWidth="1" />
        {Array.from({ length: 17 }, (_, i) => 70 + i * 6.3).map(x => (
          <line key={x} x1={x} y1="28" x2={x} y2="34" stroke="#3f3f46" strokeWidth="0.7" />
        ))}

        {/* NRG office block with vertical panelling, clock panel and tall windows */}
        <rect x="4" y="50" width="70" height="40" fill="#d6c9b1" stroke="#a8977c" strokeWidth="0.8" />
        {Array.from({ length: 13 }, (_, i) => 9 + i * 5).map(x => (
          <line key={x} x1={x} y1="52" x2={x} y2="90" stroke="#b8a98d" strokeWidth="0.6" />
        ))}
        <rect x="4" y="49" width="70" height="2.5" fill="#b91c1c" />
        <rect x="4" y="53" width="14" height="12" fill="#2f5fa8" />
        <circle cx="11" cy="59" r="4" fill="#f5d052" stroke="#ffffff" strokeWidth="0.8" />
        {[22, 31, 47, 53, 59, 66].map(x => (
          <rect key={x} x={x} y="54" width="3" height="20" fill="#475569" />
        ))}
        <text x="34.5" y="62" fill="#15803d" fontSize="6.2" fontWeight="800">NRG</text>
        <rect x="22" y="82" width="26" height="3" fill="#b91c1c" />
        <rect x="27" y="85" width="12" height="5" fill="#2563eb" />
      </g>

      <line x1="16" y1={height - 46} x2={width - 16} y2={height - 46} stroke="#f1f5f9" strokeWidth="1" />
      <text x={width / 2} y={height - 27} fill="#0f172a" fontSize="14" fontWeight="700" textAnchor="middle">
        NRG PALLAS · HFR
      </text>
      <text x={width / 2} y={height - 11} fill="#6d28d9" fontSize="11" fontWeight="600" textAnchor="middle">
        Petten · 45 MWth HFR
      </text>
    </g>
  );
}

// HUB 3: EPZ BORSSELE PLANT
function renderEpzHub(
  hub: HubData,
  status: 'normal' | 'highlighted' | 'dimmed',
  onHover: (id: string | null) => void,
  onSelect: (id: string) => void
) {
  const { x, y, width, height } = hub.coordinates;
  const isDimmed = status === 'dimmed';
  const isHighlighted = status === 'highlighted';

  return (
    <g
      key={hub.id}
      id={`hub-${hub.id}`}
      className={`hub-node cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover(hub.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(hub.id)}
    >
      <rect
        width={width}
        height={height}
        rx="14"
        fill="#ffffff"
        stroke={isHighlighted ? '#ca8a04' : '#94a3b8'}
        strokeWidth={isHighlighted ? '2.5' : '1.2'}
        filter={isHighlighted ? 'url(#shadow-card-active)' : 'url(#shadow-card)'}
      />

      {/* Top colour accent, matching the smaller cards */}
      <path d={`M 0 14 Q 0 0 14 0 L ${width - 14} 0 Q ${width} 0 ${width} 14 L ${width} 4 L 0 4 Z`} fill={hub.color} />

      {/* BORSSELE: white domed containment with stack, red and tan plant buildings, blue gantry and pylon */}
      <g transform="translate(14, 18)">
        <rect x="0" y="90" width="202" height="6" rx="3" fill="#dfe7d3" />

        {/* Blue handling gantry (left) */}
        <rect x="6" y="30" width="7" height="60" fill="#2a6fb0" />
        <rect x="0" y="30" width="34" height="4" fill="#2a6fb0" />
        <rect x="4" y="22" width="11" height="8" fill="#1d5a94" />
        <rect x="6" y="25" width="3" height="3" fill="#e0f2fe" />

        {/* Ventilation stack behind the dome */}
        <rect x="84" y="4" width="4" height="30" fill="#e5e7eb" stroke="#b6bcc6" strokeWidth="0.6" />

        {/* Tan multi-storey building with blue roof strip */}
        <rect x="116" y="36" width="56" height="54" fill="#c9b79a" stroke="#9c8a6c" strokeWidth="0.8" />
        <rect x="116" y="32" width="56" height="4" fill="#2a6fb0" />
        {[44, 54, 64].map(y => (
          <rect key={y} x="119" y={y} width="50" height="5" fill="#9fb4c4" stroke="#7b8fa0" strokeWidth="0.5" />
        ))}

        {/* White reactor containment: drum with hemispherical dome */}
        <rect x="18" y="56" width="88" height="34" fill="url(#grad-epz-dome)" stroke="#94a3b8" strokeWidth="1" />
        <path d="M 18 56 A 44 44 0 0 1 106 56 Z" fill="url(#grad-epz-dome)" stroke="#94a3b8" strokeWidth="1" />

        {/* Red plant building in front of the dome */}
        <rect x="74" y="58" width="52" height="32" fill="#b83a3a" stroke="#8c2a2a" strokeWidth="0.8" />
        <rect x="74" y="56" width="52" height="3" fill="#7f2424" />
        <rect x="80" y="66" width="40" height="3" fill="#f1f5f9" opacity="0.85" />
        {[80, 92, 104, 116].map(x => (
          <rect key={x} x={x} y="74" width="5" height="8" fill="#e2e8f0" opacity="0.8" />
        ))}

        {/* Low turbine hall with glass band */}
        <rect x="40" y="76" width="132" height="14" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
        <rect x="40" y="76" width="132" height="3" fill="#94a3b8" />
        <rect x="44" y="81" width="124" height="6" fill="#7fa3b8" />
        {Array.from({ length: 12 }, (_, i) => 52 + i * 10.5).map(x => (
          <line key={x} x1={x} y1="81" x2={x} y2="87" stroke="#64748b" strokeWidth="0.8" />
        ))}

        {/* Transmission pylon (grid connection) */}
        <g stroke="#ca8a04" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <line x1="184" y1="90" x2="192" y2="34" />
          <line x1="200" y1="90" x2="192" y2="34" />
          <line x1="187" y1="62" x2="197" y2="62" />
          <line x1="185" y1="48" x2="199" y2="48" />
        </g>
        <g fill="#ca8a04">
          <circle cx="187" cy="62" r="1.5" />
          <circle cx="197" cy="62" r="1.5" />
          <circle cx="185" cy="48" r="1.5" />
          <circle cx="199" cy="48" r="1.5" />
        </g>
      </g>

      <line x1="16" y1={height - 46} x2={width - 16} y2={height - 46} stroke="#f1f5f9" strokeWidth="1" />
      <text x={width / 2} y={height - 27} fill="#0f172a" fontSize="14" fontWeight="700" textAnchor="middle">
        EPZ BORSSELE (KCB)
      </text>
      <text x={width / 2} y={height - 11} fill="#a16207" fontSize="11" fontWeight="600" textAnchor="middle">
        485 MWe net · ~4 TWh/yr
      </text>
    </g>
  );
}

// HUB 4: COVRA (HABOG ORANGE CUBE)
function renderCovraHub(
  hub: HubData,
  status: 'normal' | 'highlighted' | 'dimmed',
  onHover: (id: string | null) => void,
  onSelect: (id: string) => void
) {
  const { x, y, width, height } = hub.coordinates;
  const isDimmed = status === 'dimmed';
  const isHighlighted = status === 'highlighted';

  return (
    <g
      key={hub.id}
      id={`hub-${hub.id}`}
      className={`hub-node cursor-pointer ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => onHover(hub.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(hub.id)}
    >
      <rect
        width={width}
        height={height}
        rx="14"
        fill="#ffffff"
        stroke={isHighlighted ? '#ea580c' : '#94a3b8'}
        strokeWidth={isHighlighted ? '2.5' : '1.2'}
        filter={isHighlighted ? 'url(#shadow-card-active)' : 'url(#shadow-card)'}
      />

      {/* Top colour accent, matching the smaller cards */}
      <path d={`M 0 14 Q 0 0 14 0 L ${width - 14} 0 Q ${width} 0 ${width} 14 L ${width} 4 L 0 4 Z`} fill={hub.color} />

      {/* ISOMETRIC HABOG STORAGE HALL + VENT STACKS ART */}
      <g transform="translate(22, 18)">
        {/* Concrete platform */}
        <polygon points="14,62 96,24 180,62 96,100" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" strokeLinejoin="round" />

        {/* Hall: top, left face, right face */}
        <polygon points="54,34 100,12 144,34 98,56" fill="#fcd34d" stroke="#b45309" strokeWidth="1" strokeLinejoin="round" />
        <polygon points="54,34 98,56 98,84 54,62" fill="#f2b632" stroke="#b45309" strokeWidth="1" strokeLinejoin="round" />
        <polygon points="98,56 144,34 144,62 98,84" fill="#dc9a1f" stroke="#b45309" strokeWidth="1" strokeLinejoin="round" />

        {/* Cladding panel joints */}
        <g transform="matrix(44,22,0,28,54,34)" stroke="#c98a1c" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
          <line x1="0" y1="0.25" x2="1" y2="0.25" />
          <line x1="0" y1="0.5" x2="1" y2="0.5" />
          <line x1="0" y1="0.75" x2="1" y2="0.75" />
          <line x1="0.33" y1="0" x2="0.33" y2="1" />
          <line x1="0.66" y1="0" x2="0.66" y2="1" />
        </g>
        <g transform="matrix(46,-22,0,28,98,56)" stroke="#a86a12" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
          <line x1="0" y1="0.25" x2="1" y2="0.25" />
          <line x1="0" y1="0.5" x2="1" y2="0.5" />
          <line x1="0" y1="0.75" x2="1" y2="0.75" />
          <line x1="0.33" y1="0" x2="0.33" y2="1" />
          <line x1="0.66" y1="0" x2="0.66" y2="1" />
        </g>

        {/* Louvred ventilation band on the left face */}
        <g transform="matrix(44,22,0,28,54,34)">
          <rect x="0.5" y="0.55" width="0.38" height="0.2" fill="#64748b" opacity="0.6" />
          <line x1="0.5" y1="0.62" x2="0.88" y2="0.62" stroke="#e2e8f0" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          <line x1="0.5" y1="0.69" x2="0.88" y2="0.69" stroke="#e2e8f0" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </g>

        {/* Three silver vent stacks with caps */}
        <g>
          <rect x="85.5" y="0" width="5" height="24" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
          <ellipse cx="88" cy="0" rx="4.5" ry="1.8" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
          <rect x="103.5" y="12" width="5" height="18" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
          <ellipse cx="106" cy="12" rx="4.5" ry="1.8" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
          <rect x="121.5" y="16" width="5" height="14" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
          <ellipse cx="124" cy="16" rx="4.5" ry="1.8" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
        </g>
      </g>

      <line x1="16" y1={height - 46} x2={width - 16} y2={height - 46} stroke="#f1f5f9" strokeWidth="1" />
      <text x={width / 2} y={height - 27} fill="#0f172a" fontSize="14" fontWeight="700" textAnchor="middle">
        COVRA
      </text>
      <text x={width / 2} y={height - 11} fill="#c2410c" fontSize="11" fontWeight="600" textAnchor="middle">
        HABOG, VOG-2 &amp; LOG · 100y+ Safe
      </text>
    </g>
  );
}
