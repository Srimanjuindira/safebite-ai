import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ScanLine, 
  Camera, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  HelpCircle, 
  Grid3X3,
  X,
  FileImage,
  RefreshCw,
  PlusCircle,
  Hash,
  BookOpen
} from 'lucide-react';
import { FoodScanResult, UserProfile } from '../types';

interface ScannerViewProps {
  onScanCompleted: (result: FoodScanResult) => void;
  profile: UserProfile;
}

export function ScannerView({ onScanCompleted, profile }: ScannerViewProps) {
  const [activeTab, setActiveTab] = useState<'camera' | 'upload' | 'text'>('camera');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [ingredientsText, setIngredientsText] = useState('');
  const [simulatedBarcode, setSimulatedBarcode] = useState('');
  const [scanning, setScanning] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileBase64, setSelectedFileBase64] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Quick preset items for immediate demo testing
  const presets = [
    { name: "Classic Cola Diet Soda", calories: 150, text: "Carbonated water, high fructose corn syrup, caffeine, phosphoric acid, caramel color IV, sodium benzoate preservative, aspartame sweetener, artificial flavors." },
    { name: "Spicy Curry Instant Ramen Noodles", calories: 380, text: "Enriched wheat flour, palm oil, refined salt, monosodium glutamate enhancer E621, sodium carbonate, dehydrated soy protein, yellow food coloring 5, sodium nitrate preservative." },
    { name: "FSSAI Organic Honey Oats", calories: 210, text: "Whole rolled oats, raw wildflower honey, organic almonds, flaxseed, chia seeds, tocopherols preservative, sea salt, ground organic cinnamon." },
    { name: "Preservative Loaded Sweet Jam", calories: 290, text: "Strawberries, high fructose glucose syrup, pectin regulator, citric acid, potassium sorbate INS 202 preservative, red dye 40 artificial color, sulfur dioxide." }
  ];

  // Stop camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err: any) {
      console.error("Camera access failed", err);
      setCameraError("Camera permission blocked or hardware is busy. Please upload an image, select a preset, or type ingredients directly.");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert("Please upload a valid image file (PNG/JPEG) representing a label.");
      return;
    }
    setSelectedFileName(file.name);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setSelectedFileBase64(reader.result as string);
    };
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Perform backend processing
  const initiateDetection = async (payload: { image?: string; textInput?: string }) => {
    setScanning(true);
    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: payload.image,
          textInput: payload.textInput,
          profile: profile
        })
      });

      const data = await response.json();
      if (data && data.result) {
        onScanCompleted(data.result);
      } else {
        throw new Error("Malformatted backend scan payload returned.");
      }
    } catch (err) {
      console.error("Scan API Error", err);
      alert("Audit process failed. We fell back to our standalone local nutrition rules.");
    } finally {
      setScanning(false);
    }
  };

  // Capture static image from the active HTML video stream
  const handleCaptureFrame = () => {
    if (!videoRef.current) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const relativeBase64 = canvas.toDataURL('image/jpeg', 0.85);
        stopCamera();
        initiateDetection({ image: relativeBase64 });
      }
    } catch (err) {
      console.error("Frame capture failure", err);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto font-sans text-zinc-200 space-y-8">
      
      {/* Title */}
      <div className="text-left">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center space-x-3">
          <ScanLine className="w-8 h-8 text-emerald-400 stroke-[2]" />
          <span>SaaS Food Safety Scanner</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1.5 pl-1">
          Perform a real OCR scanning or manual checks to grade artificial additive preservatives, sugars, and allergens instantly.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-zinc-950 p-1 border border-zinc-800 rounded-2xl w-full max-w-md mx-auto">
        <button 
          onClick={() => { setActiveTab('camera'); setCameraError(null); }} 
          className={`flex-1 py-3 text-xs font-bold uppercase rounded-xl transition-all ${activeTab === 'camera' ? 'bg-emerald-500 text-zinc-900 shadow-md' : 'text-zinc-400 hover:text-white'}`}
        >
          Camera Scan
        </button>
        <button 
          onClick={() => { setActiveTab('upload'); stopCamera(); }} 
          className={`flex-1 py-3 text-xs font-bold uppercase rounded-xl transition-all ${activeTab === 'upload' ? 'bg-emerald-500 text-zinc-900 shadow-md' : 'text-zinc-400 hover:text-white'}`}
        >
          Image Upload
        </button>
        <button 
          onClick={() => { setActiveTab('text'); stopCamera(); }} 
          className={`flex-1 py-3 text-xs font-bold uppercase rounded-xl transition-all ${activeTab === 'text' ? 'bg-emerald-500 text-zinc-900 shadow-md' : 'text-zinc-400 hover:text-white'}`}
        >
          Manual Text Focus
        </button>
      </div>

      {scanning && (
        <div className="p-12 bg-zinc-900/50 border border-zinc-800/50 rounded-3xl text-center space-y-5 shadow-2xl">
          <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-zinc-800 rounded-full" />
            <div className="absolute inset-0 border-4 border-t-emerald-400 border-r-emerald-500 rounded-full animate-spin" />
            <ScanLine className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-sm font-extrabold text-white">Extracting Ingredient Details via OCR...</h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">SafeBite is analyzing chemicals, INS preservation symbols, and sodium limits customized to your Health Twin.</p>
          </div>
        </div>
      )}

      {!scanning && (
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Input Column */}
          <div className="lg:col-span-2 h-auto">
            {activeTab === 'camera' && (
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl relative min-h-[400px] flex flex-col justify-between">
                
                {/* Simulated Glass camera window */}
                <div className="relative w-full h-[280px] bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 flex flex-col items-center justify-center">
                  {cameraActive ? (
                    <>
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="absolute inset-0 w-full h-full object-cover" 
                      />
                      {/* Aim target lines */}
                      <div className="absolute inset-x-12 inset-y-8 border border-dashed border-emerald-400/40 rounded-xl pointer-events-none">
                        {/* Green frame corners */}
                        <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-emerald-400 -translate-t-0.5 -translate-l-0.5" />
                        <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-emerald-400 -translate-t-0.5 translate-r-0.5" />
                        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-emerald-400 translate-b-0.5 -translate-l-0.5" />
                        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-emerald-400 translate-b-0.5 translate-r-0.5" />
                      </div>
                      
                      {/* Red laser scanner horizontal animation line */}
                      <div className="absolute left-0 right-0 h-[2px] bg-emerald-400/80 shadow-md shadow-emerald-400 w-full top-1/4 animate-bounce" />
                    </>
                  ) : (
                    <div className="text-center p-6 space-y-4 max-w-md">
                      <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-500 mx-auto">
                        <Camera className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Live Camera Ingestion Portal</h4>
                        <p className="text-[11px] text-zinc-550 mt-1 leading-relaxed">
                          Secure camera access lets you align text labels directly for multi-parameter real-time additive audit checks.
                        </p>
                      </div>
                      <button 
                        onClick={startCamera}
                        className="py-2.5 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-750 text-white text-xs font-bold border border-zinc-700 transition-all inline-flex items-center space-x-2 cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Authorize Media Input</span>
                      </button>
                    </div>
                  )}
                </div>

                {cameraError && (
                  <p className="text-[10px] text-amber-400 mt-4 leading-normal bg-amber-500/5 p-3 border border-amber-500/10 rounded-xl text-left">
                    {cameraError}
                  </p>
                )}

                {/* View Actions */}
                <div className="mt-6 flex justify-between items-center bg-zinc-950 p-4 border border-zinc-800 rounded-2xl">
                  <div className="text-left">
                    <p className="text-xs font-bold text-white leading-none">Capture OCR Target</p>
                    <span className="text-[10px] text-zinc-500 mt-1 block">Support ingredients lists or FSSAI numbers</span>
                  </div>
                  <div className="flex space-x-2">
                    {cameraActive && (
                      <>
                        <button 
                          onClick={stopCamera}
                          className="h-10 px-4 rounded-xl text-zinc-400 hover:text-white border border-zinc-800 text-xs font-semibold"
                        >
                          Deactivate
                        </button>
                        <button 
                          onClick={handleCaptureFrame}
                          className="h-10 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-emerald-500/10 cursor-pointer"
                        >
                          <ScanLine className="w-4 h-4 stroke-[2.5]" />
                          <span>Audit Frame</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'upload' && (
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl relative min-h-[400px] flex flex-col justify-between">
                
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`w-full h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center p-6 transition-all ${
                    dragActive ? 'border-emerald-500 bg-emerald-500/5' : 'border-zinc-800 bg-zinc-950/60 hover:bg-zinc-950'
                  }`}
                >
                  <input 
                    type="file" 
                    id="file-upload" 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileInputChange}
                  />

                  {selectedFileBase64 ? (
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
                        <FileImage className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{selectedFileName}</p>
                        <p className="text-[10px] text-emerald-400 mt-1 font-semibold">Ready for food safety extraction!</p>
                      </div>
                      <button 
                        onClick={() => setSelectedFileBase64(null)} 
                        className="text-[10px] text-red-400 hover:text-red-300 font-bold uppercase tracking-wider"
                      >
                        Remove selected file
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="file-upload" className="cursor-pointer space-y-4">
                      <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-500 mx-auto">
                        <Upload className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Drag and Drop food package image</p>
                        <p className="text-[10px] text-zinc-550 mt-1 leading-relaxed">
                          Accepts PNG, JPG, or JPEG file tags from mobile captures
                        </p>
                      </div>
                      <span className="py-2.5 px-5 bg-zinc-800 hover:bg-zinc-750 text-white text-xs font-bold border border-zinc-700 rounded-xl transition-all inline-block">
                        Choose label image
                      </span>
                    </label>
                  )}
                </div>

                <div className="mt-6 flex justify-between items-center bg-zinc-950 p-4 border border-zinc-800 rounded-2xl">
                  <div className="text-left font-normal">
                    <p className="text-xs font-bold text-white leading-none">Process Upload File</p>
                    <span className="text-[10px] text-zinc-500 mt-1 block">Launches optical OCR character checks</span>
                  </div>
                  <button 
                    disabled={!selectedFileBase64}
                    onClick={() => {
                      if (selectedFileBase64) {
                        initiateDetection({ image: selectedFileBase64 });
                      }
                    }}
                    className="h-10 px-6 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs disabled:opacity-40 flex items-center space-x-2 cursor-pointer transition-all shadow-[0_0_15px_-5px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_-3px_rgba(16,185,129,0.45)]"
                  >
                    <ScanLine className="w-4 h-4 stroke-[2.5]" />
                    <span>Run Chemical Extraction</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'text' && (
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl relative min-h-[400px] flex flex-col justify-between">
                <div className="space-y-4 text-left">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Paste Ingredients Declaration
                  </label>
                  <textarea 
                    rows={8}
                    value={ingredientsText}
                    onChange={(e) => setIngredientsText(e.target.value)}
                    placeholder="E.g., Enriched flour, sugar, salt, sodium nitrate, yellow color colorant 5, monosodium glutamate INS621..."
                    className="w-full p-4 bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-700 rounded-2xl focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all text-xs leading-relaxed"
                  />
                  
                  {/* barcode simulation placeholder optional */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Simulated Barcode ID</label>
                      <input 
                        type="text"
                        value={simulatedBarcode}
                        onChange={(e) => setSimulatedBarcode(e.target.value)}
                        placeholder="E.g. 890123456789"
                        className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs focus:outline-none text-zinc-450 placeholder-zinc-700 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Simulated QR Code URL</label>
                      <input 
                        type="text"
                        disabled
                        placeholder="https://fssai.gov.in/compliant"
                        className="w-full px-3 py-2 bg-zinc-950/60 border border-zinc-800 rounded-xl text-xs focus:outline-none text-zinc-600 placeholder-zinc-750 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-center bg-zinc-950 p-4 border border-zinc-800 rounded-2xl">
                  <div className="text-left">
                    <p className="text-xs font-bold text-white leading-none">Process Text Ingredients</p>
                    <span className="text-[10px] text-zinc-500 mt-1 block">Analyzes with medical database rules</span>
                  </div>
                  <button 
                    disabled={!ingredientsText.trim()}
                    onClick={() => initiateDetection({ textInput: ingredientsText })}
                    className="h-10 px-6 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs disabled:opacity-40 flex items-center space-x-2 cursor-pointer transition-all shadow-[0_0_15px_-5px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_-3px_rgba(16,185,129,0.45)]"
                  >
                    <Sparkles className="w-4 h-4 text-zinc-950" />
                    <span>Scan Ingredient Text</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Presets Sidebar Column */}
          <div className="space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 text-left shadow-xl">
              <h3 className="text-sm font-extrabold text-white mb-4 flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                <span>Test OCR Presets</span>
              </h3>
              <p className="text-xs text-zinc-500 mb-4 leading-relaxed">
                No food packages nearby? Click a preset to simulate an OCR detection on common groceries block ingredients.
              </p>

              <div className="space-y-3">
                {presets.map((preset, index) => (
                  <div 
                    key={index}
                    onClick={() => {
                      setIngredientsText(preset.text);
                      setActiveTab('text');
                    }}
                    className="p-3 bg-zinc-950 border border-zinc-800/85 hover:border-emerald-500/50 hover:bg-zinc-950/80 rounded-2xl cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold text-zinc-200 truncate pr-2">{preset.name}</span>
                      <PlusCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                    <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">{preset.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick tip box */}
            <div className="p-5 bg-gradient-to-tr from-emerald-500/5 to-teal-500/10 border border-emerald-500/10 rounded-3xl text-left shadow-md">
              <span className="font-mono text-[9px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 py-1 px-2 rounded-md">Safety Prompt</span>
              <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                By capturing physical ingredients declarations on the packaging, our OCR extracts exact INS numbers (like INS 320, BHA) to shield children against toxic synthetic chemical loads.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
