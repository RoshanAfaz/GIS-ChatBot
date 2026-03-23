import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  useMap,
  CircleMarker,
  LayersControl,
  LayerGroup
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  ChevronRight,
  Info,
  Crosshair,
  MapPin,
  Calendar,
  Flame,
  MessageSquare,
  Send,
  AlertTriangle,
  TrendingUp,
  ShieldAlert,
  Clock,
  Globe,
  Map as MapIcon,
  Activity,
  Bot,
  User as UserIcon,
  Mic,
  Paperclip,
  Zap,
  Navigation2,
  Heart,
  Stethoscope
} from "lucide-react";
import HeatmapLayer from "../components/HeatmapLayer";
import LayerControlPanel from "../components/LayerControlPanel";
import InsightPanel from "../components/InsightPanel";

const HEATMAP_SAMPLES = [
  [11.0168, 76.9558], [11.0175, 76.9565], [11.0180, 76.9542],
  [11.0191, 76.9531], [11.0202, 76.9550], [11.0150, 76.9580],
  [11.0220, 76.9520], [11.0185, 76.9560], [11.0195, 76.9570],
  [11.0170, 76.9540],
];

const HOSPITAL_DATA = [
  { center: [11.0125, 76.9535], name: "PSG Hospitals", urgent: true },
  { center: [11.0250, 76.9680], name: "KMCH Tech Center", urgent: false },
  { center: [11.0080, 76.9450], name: "G. Kuppuswamy Memorial", urgent: true },
];

const TRAFFIC_DATA = [
  [11.0195, 76.9585], [11.0185, 76.9575], [11.0205, 76.9595],
  [11.0175, 76.9555], [11.0215, 76.9605], [11.0190, 76.9570],
];

// Mock Data
const MOCK_MESSAGES = [
  { id: 1, role: "ai", text: "Welcome. I'm ready to assist with your spatial queries. You can ask for incident reports or location analysis." },
  { id: 2, role: "user", text: "Are there any traffic incidents?" },
  { id: 3, role: "ai", text: "I've located 3 accident reports from today's dataset. Mapping the locations now." },
];

const INSIGHT_DATA = [
  { 
    id: 1, 
    title: "High-Risk Hotspot Detected", 
    description: "Multi-incident cluster identified near Gandhipuram tech corridor. Emergency units on standby.",
    status: "Critical",
    type: "critical",
    icon: ShieldAlert,
    intensity: 85,
    location: [11.0183, 76.9558]
  },
  { 
    id: 2, 
    title: "Traffic Density Surge", 
    description: "Abnormal vehicular flow detected on Avinashi Road. Predicted 12m delay in peak transit.",
    status: "Active",
    type: "warning",
    icon: Zap,
    intensity: 64,
    location: [11.0125, 76.9535]
  },
  { 
    id: 3, 
    title: "Resource Integrity: Normal", 
    description: "Geospatial data sync from national server completed. All 500+ SHP sensors operational.",
    status: "Stable",
    type: "info",
    icon: Activity,
    intensity: 100,
    location: [11.012, 76.955]
  },
];

const HOTSPOTS = [
  { center: [11.0183, 76.9558], color: "red", radius: 35, intensity: 0.9, label: "Gandhipuram Hub", count: 85 },
  { center: [11.025, 76.965], color: "orange", radius: 25, intensity: 0.6, label: "Hope College", count: 32 },
  { center: [11.035, 76.95], color: "blue", radius: 15, intensity: 0.4, label: "Road Maintenance", count: 4 },
];

function MapController({ isSidebarOpen, mapCenter, mapZoom }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
  }, [isSidebarOpen, map]);

  useEffect(() => {
    if (mapCenter) {
      map.flyTo(mapCenter, mapZoom, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [mapCenter, mapZoom, map]);

  return null;
}

const MapDashboard = ({ isDarkMode, animationsEnabled }) => {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hotspots, setHotspots] = useState(HOTSPOTS);
  const [mapCenter, setMapCenter] = useState([11.012, 76.955]);
  const [mapZoom, setMapZoom] = useState(13);
  const [searchQuery, setSearchQuery] = useState("");
  const [showInsights, setShowInsights] = useState(true);
  const [showLayers, setShowLayers] = useState(false);
  const [baseLayer, setBaseLayer] = useState("Modern Canvas");
  const [searchHistory, setSearchHistory] = useState(["Chennai", "Coimbatore", "RS Puram"]);
  const [showSearchHistory, setShowSearchHistory] = useState(false);
  const [layers, setLayers] = useState({
    hotspots: { name: "Accident Hotspots", active: true },
    hospitals: { name: "Emergency Care", active: true },
    traffic: { name: "Live Traffic Flow", active: false }
  });

  const toggleLayer = (id) => {
    setLayers(prev => ({
      ...prev,
      [id]: { ...prev[id], active: !prev[id].active }
    }));
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput("");

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: currentInput,
          history: messages
        })
      });

      const data = await response.json();

      // NEW: Dynamic Layer Control from AI Intent
      const queryLower = currentInput.toLowerCase();
      let newLayers = { ...layers };
      let triggeredAction = false;

      if (queryLower.includes("hotspot") || queryLower.includes("accident")) {
        newLayers.hotspots.active = true;
        triggeredAction = true;
      }
      if (queryLower.includes("hospital") || queryLower.includes("clinic") || queryLower.includes("doctor")) {
        newLayers.hospitals.active = true;
        triggeredAction = true;
      }
      if (queryLower.includes("traffic") || queryLower.includes("congestion") || queryLower.includes("jam")) {
        newLayers.traffic.active = true;
        triggeredAction = true;
      }

      if (triggeredAction) {
        setLayers(newLayers);
        // If the backend didn't provide a view, use defaults for Coimbatore
        if (!data.result.view) {
          setMapCenter([11.018, 76.955]);
          setMapZoom(14);
        }
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: "ai",
        text: data.result.message
      }]);

      if (data.result.view) {
        setMapCenter(data.result.view);
        setMapZoom(data.result.intent === "hotspot_analysis" ? 14 : 11);
      }

      if (data.result.data && data.result.data.length > 0) {
        const newHotspots = data.result.data.map(spot => ({
          center: spot.center,
          color: spot.intensity > 0.7 ? "red" : "orange",
          radius: spot.intensity * 25,
          intensity: spot.intensity,
          label: spot.label || "Dynamic Cluster",
          count: spot.count || 0
        }));
        setHotspots(newHotspots);
      } else if (!data.result.data || data.result.data.length === 0) {
        if (data.result.intent !== "location_query") {
          setHotspots([]);
        }
      }

    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: "ai",
        text: "System Offline: Unable to connect to spatial database. Reverting to local cache."
      }]);
    }
  };

  const handleSearch = async (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      try {
        const response = await fetch(`http://localhost:5000/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: `show me ${searchQuery}`,
            history: messages
          })
        });
        const data = await response.json();
        if (data.result.view) {
          setMapCenter(data.result.view);
          setMapZoom(13);
          if (!searchHistory.includes(searchQuery)) {
            setSearchHistory(prev => [searchQuery, ...prev].slice(0, 5));
          }
        }
      } catch (err) {
        console.error("Search failed", err);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden h-full">
      <main className="flex-1 flex overflow-hidden relative">
        {/* SIDEBAR */}
        <AnimatePresence mode="wait">
          {(isSidebarOpen || (typeof window !== 'undefined' && window.innerWidth >= 768)) && (
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -400, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 180 }}
              className={`absolute md:relative inset-y-0 left-0 w-[85%] md:w-[400px] border-r flex flex-col z-[900] shadow-2xl md:shadow-none transition-all duration-700 backdrop-blur-xl ${isDarkMode ? "bg-slate-950/80 border-slate-800" : "bg-white/80 border-gray-100"}`}
            >
              <div className={`p-4 border-b flex items-center justify-between transition-colors ${isDarkMode ? "bg-slate-800/50 border-slate-700" : "bg-slate-50/20 border-gray-100"}`}>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <MessageSquare className="w-4 h-4 text-brand-blue" />
                  </div>
                  <div>
                    <span className="font-bold text-gray-700 block leading-none">Control Panel</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Connected to local backend</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="md:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-400"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
              </div>

              <div className={`flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-wrap break-words transition-colors ${isDarkMode ? "bg-slate-900/50" : "bg-slate-50/10"}`}>
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      layout
                      initial={animationsEnabled ? { opacity: 0, y: 20, scale: 0.9, filter: 'blur(5px)' } : {}}
                      animate={animationsEnabled ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
                      transition={{ 
                        type: "spring", 
                        damping: 20, 
                        stiffness: 150,
                        layout: { duration: 0.3 }
                      }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[88%] p-4 rounded-[24px] text-[13px] leading-relaxed shadow-xl backdrop-blur-md transition-all whitespace-pre-wrap flex gap-3 ${msg.role === "user"
                        ? isDarkMode ? "bg-slate-800/90 text-slate-100 border border-slate-700 ml-auto" : "bg-white text-gray-700 border border-slate-100 ml-auto flex-row-reverse"
                        : isDarkMode ? "bg-blue-600/20 text-blue-100 border border-blue-500/30" : "bg-gradient-to-br from-blue-600 to-brand-blue text-white shadow-blue-500/20"
                        }`}>
                        <div className={`flex-shrink-0 w-8 h-8 rounded-2xl flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-100/10 text-slate-400' : 'bg-white/20 text-white'}`}>
                          {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
                        </div>
                        <div className="flex-1">
                          {msg.text}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className={`p-4 border-t transition-colors ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-100"}`}>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-400 transition-colors">
                      <Paperclip className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask about hotspots or risks..."
                    className={`w-full pl-12 pr-24 py-4 border rounded-2xl text-sm font-medium focus:outline-none transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 focus:border-blue-500 text-white' : 'bg-slate-50/50 border-gray-200 focus:border-brand-blue'}`}
                  />
                  <div className="absolute right-14 top-1/2 -translate-y-1/2">
                    <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-400 transition-colors">
                      <Mic className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={handleSend}
                    className="absolute right-2.5 top-2.5 p-2 bg-brand-blue text-white rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-brand-blue/20 active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAP */}
        <div className="flex-1 relative bg-slate-100 overflow-hidden">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            className="w-full h-full z-0"
            zoomControl={false}
          >
            <MapController isSidebarOpen={isSidebarOpen} mapCenter={mapCenter} mapZoom={mapZoom} />
            <LayersControl position="topright">
              <LayersControl.BaseLayer checked={baseLayer === "Modern Canvas"} name="Modern Canvas">
                <TileLayer
                  attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
              </LayersControl.BaseLayer>
              <LayersControl.BaseLayer checked={baseLayer === "High-Res Satellite"} name="High-Res Satellite">
                <TileLayer
                  attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                />
              </LayersControl.BaseLayer>
              <LayersControl.BaseLayer checked={baseLayer === "Night Insight"} name="Night Insight">
                <TileLayer
                  attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
              </LayersControl.BaseLayer>

              <LayersControl.Overlay checked name="Active Telemetry">
                <LayerGroup>
                  {hotspots.map((spot, i) => (
                    <CircleMarker
                      key={i}
                      center={spot.center}
                      pathOptions={{
                        fillColor: spot.color,
                        color: spot.color,
                        weight: 2,
                        opacity: spot.intensity,
                        fillOpacity: spot.intensity * 0.4
                      }}
                      radius={spot.radius}
                    >
                      <Popup className="custom-popup">
                        <div className="p-2 min-w-[150px]">
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-2 h-2 rounded-full animate-ping ${spot.color === 'red' ? 'bg-red-500' : 'bg-orange-500'}`} />
                            <p className="font-bold text-xs uppercase tracking-tight text-slate-800">{spot.label}</p>
                          </div>
                          <div className="h-[1px] bg-slate-100 my-1.5" />
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[10px]">
                              <div className="flex items-center gap-1.5 text-slate-400">
                                <AlertTriangle className="w-3 h-3" />
                                <span className="font-medium">Total Incidents:</span>
                              </div>
                              <span className="font-bold text-slate-700">{spot.count !== undefined ? spot.count : "N/A"} cases</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px]">
                              <div className="flex items-center gap-1.5 text-slate-400">
                                <ShieldAlert className="w-3 h-3" />
                                <span className="font-medium">Reliability Score:</span>
                              </div>
                              <span className="font-bold text-slate-700">{(spot.intensity * 100).toFixed(0)}%</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px]">
                              <div className="flex items-center gap-1.5 text-slate-400">
                                <Clock className="w-3 h-3" />
                                <span className="font-medium">Last Sync:</span>
                              </div>
                              <span className="font-bold text-slate-700">Just now</span>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </CircleMarker>
                  ))}
                </LayerGroup>
              </LayersControl.Overlay>
            </LayersControl>

            <ZoomControl position="bottomright" />
            
            {layers.hotspots.active && (
              <HeatmapLayer points={HEATMAP_SAMPLES} radius={35} />
            )}

            {layers.traffic.active && (
              <HeatmapLayer points={TRAFFIC_DATA} radius={20} blur={20} opacity={0.5} />
            )}

            {layers.hospitals.active && HOSPITAL_DATA.map((hosp, i) => (
              <CircleMarker
                key={`hosp-${i}`}
                center={hosp.center}
                pathOptions={{
                  fillColor: "#10b981",
                  color: "#ffffff",
                  weight: 2,
                  opacity: 1,
                  fillOpacity: 0.9
                }}
                radius={8}
              >
                <Popup className="custom-popup">
                  <div className="p-2 flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 rounded-lg">
                      <Heart className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{hosp.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Emergency 24/7</p>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>

          {/* OVERLAYS */}
          <div className="absolute top-4 left-4 right-4 md:right-auto flex flex-col md:flex-row gap-3 z-[400]">
            <div className="relative group">
              <div className={`backdrop-blur-xl border shadow-2xl px-4 py-3 rounded-2xl flex items-center gap-3 flex-1 md:flex-none md:w-80 group transition-all hover:ring-4 hover:ring-blue-500/5 ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-white'}`}>
                <Search className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSearchHistory(true)}
                  onBlur={() => setTimeout(() => setShowSearchHistory(false), 200)}
                  onKeyDown={handleSearch}
                  className="bg-transparent border-none text-[13px] font-semibold focus:outline-none w-full placeholder-slate-300"
                  placeholder="Region, Lat/Long, or Object ID..."
                />
              </div>
              <AnimatePresence>
                {showSearchHistory && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute top-full left-0 right-0 mt-2 backdrop-blur-xl border shadow-2xl rounded-2xl py-2 overflow-hidden ${isDarkMode ? 'bg-slate-900/90 border-slate-800 text-white' : 'bg-white/95 border-white text-slate-900'}`}
                  >
                    <div className="px-4 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Recent Searches</div>
                    {searchHistory.map((item) => (
                      <button
                        key={item}
                        onClick={() => {
                          setSearchQuery(item);
                          handleSearch({ key: "Enter", searchQuery: item });
                        }}
                        className={`w-full px-4 py-2 text-left text-xs font-semibold transition-colors flex items-center gap-2 ${isDarkMode ? 'hover:bg-slate-800 hover:text-blue-400' : 'hover:bg-slate-50 hover:text-brand-blue'}`}
                      >
                        <Clock className="w-3 h-3" />
                        {item}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setMapCenter([11.012, 76.955]);
                  setMapZoom(13);
                }}
                className={`h-12 w-12 backdrop-blur-xl border rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-95 ${isDarkMode ? 'bg-slate-900/90 border-slate-800 text-slate-400' : 'bg-white/95 border-white text-slate-500 hover:text-brand-blue'}`}
                title="Locate Me"
              >
                <Crosshair className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  setMapCenter([20, 0]);
                  setMapZoom(2);
                }}
                className={`h-12 w-12 backdrop-blur-xl border rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-95 ${isDarkMode ? 'bg-slate-900/90 border-slate-800 text-slate-400' : 'bg-white/95 border-white text-slate-500 hover:text-brand-blue'}`}
                title="Global Overview"
              >
                <Globe className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* INSIGHT PANEL */}
          <InsightPanel 
            isDarkMode={isDarkMode}
            insights={INSIGHT_DATA}
            onCardClick={(card) => {
              if (card.location) {
                setMapCenter(card.location);
                setMapZoom(15);
              }
            }}
          />

          {/* LAYER CONTROL PANEL */}
          <LayerControlPanel 
            isDarkMode={isDarkMode}
            layers={layers}
            toggleLayer={toggleLayer}
          />
        </div>
      </main>
    </div>
  );
};

export default MapDashboard;
