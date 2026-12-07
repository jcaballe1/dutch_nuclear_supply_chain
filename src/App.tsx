import React, { useState, useEffect } from 'react';
import { TopNav } from './components/TopNav';
import { FlowMapSvg } from './components/FlowMapSvg';
import { FlowControls } from './components/FlowControls';
import { FlowLegend } from './components/FlowLegend';
import { SelectionPanel } from './components/SelectionPanel';
import { HubInspectorModal } from './components/HubInspectorModal';
import { NationalContextModal } from './components/NationalContextModal';
import { JourneyPlayer } from './components/JourneyPlayer';
import { FacilityRegistryView } from './components/FacilityRegistryView';
import { JOURNEY_STEPS, HUBS, FLOW_TRACKS, ADDITIONAL_DUTCH_FACILITIES } from './data/nuclearData';
import { ArrowUpRight } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'map' | 'tour' | 'facilities'>('map');
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);
  const [selectedHub, setSelectedHub] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [activeFlowFilter, setActiveFlowFilter] = useState<'all' | 'fuel' | 'electricity' | 'waste' | 'medical'>('all');
  const [currentTourStep, setCurrentTourStep] = useState<number>(0);
  const [dossierHubId, setDossierHubId] = useState<string | null>(null);
  const [isContextModalOpen, setIsContextModalOpen] = useState<boolean>(false);

  // Close modals or clear sticky focus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dossierHubId) {
          setDossierHubId(null);
        } else if (isContextModalOpen) {
          setIsContextModalOpen(false);
        } else if (selectedHub || selectedTrack) {
          setSelectedHub(null);
          setSelectedTrack(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dossierHubId, isContextModalOpen, selectedHub, selectedTrack]);

  // When tour step changes in 'tour' mode, sync flow filter
  useEffect(() => {
    if (activeView === 'tour') {
      const step = JOURNEY_STEPS[currentTourStep];
      if (step) {
        setActiveFlowFilter(step.flowFilter);
        setSelectedTrack(null);
      }
    }
  }, [activeView, currentTourStep]);

  const handleSelectHub = (hubId: string) => {
    // During the guided story the rail holds the chapter text, so a facility click opens its dossier
    if (activeView === 'tour') {
      setDossierHubId(hubId);
      return;
    }
    if (selectedHub === hubId) {
      setSelectedHub(null);
    } else {
      setSelectedHub(hubId);
      setSelectedTrack(null);
    }
  };

  const handleSelectTrack = (trackId: string | null) => {
    setSelectedTrack(trackId);
    if (trackId) {
      setSelectedHub(null);
    }
  };

  const handleResetFocus = () => {
    setSelectedHub(null);
    setSelectedTrack(null);
    setHoveredHub(null);
  };

  // Leaving the guided story by any route must drop the chapter's flow filter
  const changeView = (view: 'map' | 'tour' | 'facilities') => {
    if (activeView === 'tour' && view !== 'tour') {
      setActiveFlowFilter('all');
    }
    setActiveView(view);
  };

  const handleToggleTour = () => {
    if (activeView === 'tour') {
      changeView('map');
    } else {
      handleResetFocus();
      setCurrentTourStep(0);
      changeView('tour');
    }
  };

  // Drop a selected pathway when the chosen filter hides it
  const handleSelectFilter = (filter: typeof activeFlowFilter) => {
    setActiveFlowFilter(filter);
    const track = FLOW_TRACKS.find(t => t.id === selectedTrack);
    const tourTracks = activeView === 'tour' ? JOURNEY_STEPS[currentTourStep]?.activeTracks ?? [] : [];
    if (track && filter !== 'all' && track.flowType !== filter && !tourTracks.includes(track.id)) {
      setSelectedTrack(null);
    }
  };

  const tourStep = activeView === 'tour' ? JOURNEY_STEPS[currentTourStep] : null;
  const mainHubs = Object.values(HUBS).filter(h => h.type === 'hub');

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-slate-900 flex flex-col font-sans selection:bg-sky-600/15">
      
      {/* Top Navigation conforming to 3-Zone Top Bar Contract */}
      <TopNav
        onHome={() => changeView('map')}
        onOpenInfo={() => setIsContextModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {activeView === 'facilities' ? (
          <FacilityRegistryView
            onSelectHubOnMap={(hubId) => {
              changeView('map');
              setSelectedHub(hubId);
              setSelectedTrack(null);
            }}
            onOpenDetails={(hubId) => setDossierHubId(hubId)}
          />
        ) : (
          <div className="flex-1 flex flex-col p-3 sm:p-4 max-w-[1536px] mx-auto w-full space-y-3">

            {/* Editorial Header & Plain-Language Introduction */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-x-6 gap-y-1">
            <div className="space-y-0.5 max-w-3xl">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-serif-editorial">
                How the Dutch Nuclear Supply Chain Works
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed">
                From uranium enrichment in <strong>Almelo</strong> to carbon-free power in <strong>Borssele</strong>, life-saving medical isotopes from the reactor in <strong>Petten</strong> and a national network of <strong>cyclotrons</strong>, and 100-year waste stewardship at <strong>COVRA</strong>. Click any facility or pathway below to explore.
              </p>
            </div>

            {/* Directory pointer: the domestic hubs are on the map; the other Dutch sites are only listed in the directory */}
            <button
              onClick={() => changeView('facilities')}
              className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 shrink-0 whitespace-nowrap"
            >
              <span>Browse all {mainHubs.length + ADDITIONAL_DUTCH_FACILITIES.length} Dutch nuclear sites in the Facility Directory</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            </div>

            <div className="flex flex-col xl:flex-row gap-3">

            {/* Left Rail: flow filters and headline figures, or the guided story while it runs,
                so the map stays fully in view. Stacks above the map below xl. */}
            <aside className={`flex flex-col gap-4 shrink-0 xl:sticky xl:top-20 xl:self-start ${activeView === 'tour' ? 'xl:w-72' : 'xl:w-64'}`}>
              {activeView === 'tour' ? (
                <JourneyPlayer
                  currentStepIndex={currentTourStep}
                  onStepChange={setCurrentTourStep}
                  onExitTour={() => changeView('map')}
                  onOpenDetails={(hubId) => setDossierHubId(hubId)}
                  selectedTrackId={selectedTrack}
                  onClearSelection={handleResetFocus}
                />
              ) : (
              <>
              <FlowControls
                variant="rail"
                activeFlowFilter={activeFlowFilter}
                onSelectFilter={handleSelectFilter}
                onResetFocus={handleResetFocus}
                hasActiveFocus={!!selectedHub || !!selectedTrack}
                isTourActive={false}
                onToggleTour={handleToggleTour}
              />

              {/* Clicked facility or pathway: summary beside the map; otherwise the headline figures */}
              {selectedHub || selectedTrack ? (
                <SelectionPanel
                  selectedHubId={selectedHub}
                  selectedTrackId={selectedTrack}
                  onClose={handleResetFocus}
                  onOpenDetails={(hubId) => setDossierHubId(hubId)}
                />
              ) : (
              <div className="flex flex-wrap xl:flex-col items-start gap-x-6 gap-y-3 text-xs text-slate-600 bg-white border border-stone-200/90 rounded-xl p-3 xl:p-4 shadow-2xs">
                <span className="hidden xl:block text-[11px] font-semibold uppercase tracking-wide text-slate-400">Headline Figures</span>
                <div>
                  <span className="text-slate-400 block text-[11px]">Almelo Enrichment</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">5,000 tSWU/yr (UNL)</span>
                </div>
                <span className="text-stone-300 hidden sm:inline xl:hidden">·</span>
                <div>
                  <span className="text-slate-400 block text-[11px]">Borssele Power</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">485 MWe (~4 TWh/yr)</span>
                </div>
                <span className="text-stone-300 hidden sm:inline xl:hidden">·</span>
                <div>
                  <span className="text-slate-400 block text-[11px]">Petten Medical Isotopes</span>
                  <span className="font-bold text-slate-900 font-mono tabular-nums">30,000+ Patients / day</span>
                </div>
              </div>
              )}
              </>
              )}
            </aside>

            <div className="flex-1 min-w-0 flex flex-col xl:self-start xl:sticky xl:top-20">

            {/* Central map: no outer card, so the lane panels are the only frame and the map gets the space */}
            <div className="relative flex-1 flex flex-col gap-2">

              <div className="flex-1 w-full flex items-center justify-center">
                <FlowMapSvg
                  selectedHub={selectedHub}
                  hoveredHub={hoveredHub}
                  selectedTrack={selectedTrack}
                  activeFlowFilter={activeFlowFilter}
                  animationState="running"
                  onHoverHub={setHoveredHub}
                  onSelectHub={handleSelectHub}
                  onSelectTrack={handleSelectTrack}
                  highlightedHubs={tourStep?.activeHubs}
                  highlightedTracks={tourStep?.activeTracks}
                />
              </div>

              {/* Bottom Horizontal Material Pathway Key */}
              <FlowLegend />

            </div>

            </div>
            </div>
          </div>
        )}
      </main>

      {/* Facility Deep-Dive Dossier Modal */}
      <HubInspectorModal
        hubId={dossierHubId}
        onClose={() => setDossierHubId(null)}
        onSelectConnectedHub={(hubId) => {
          setDossierHubId(hubId);
        }}
      />

      {/* Strategic National Context Modal */}
      <NationalContextModal
        isOpen={isContextModalOpen}
        onClose={() => setIsContextModalOpen(false)}
      />

    </div>
  );
}
