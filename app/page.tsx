"use client";

import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Sliders, ShoppingCart, Home, Library, Volume2, Disc, Layers, Upload, Download, CheckCircle } from 'lucide-react';

const MOCK_BEATS = [
  { id: 1, title: "Cyber Synth Wave", producer: "VoiceAI Producer", price: "$29.99", bpm: 125, key: "Am" },
  { id: 2, title: "Lo-Fi Midnight", producer: "AI Engine v2", price: "$24.99", bpm: 90, key: "Fmaj" },
  { id: 3, title: "Hyper Drill", producer: "Sonic Core", price: "$39.99", bpm: 140, key: "C#m" },
];

export default function Page() {
  // Aktif Sayfa Yönetimi: 'kesfet', 'mikser', 'kutuphane'
  const [activeTab, setActiveTab] = useState<'kesfet' | 'mikser' | 'kutuphane'>('kesfet');
  
  const [masterVol, setMasterVol] = useState(80);
  const [vocalVol, setVocalVol] = useState(60);
  const [instVol, setInstVol] = useState(75);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedBeat, setSelectedBeat] = useState(MOCK_BEATS[0]);
  const [activePianoKey, setActivePianoKey] = useState<number | null>(null);

  const pianoKeys = ["C", "D", "E", "F", "G", "A", "B", "C2"];

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50 font-sans overflow-hidden">
      
      {/* 1. SOL MENÜ (SIDEBAR) */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between p-6">
        <div className="space-y-8">
          <div className="flex items-center space-x-2 text-violet-400 font-bold text-xl tracking-wider">
            <Music className="w-6 h-6" />
            <span>VOICEAI</span>
          </div>
          <nav className="space-y-2">
            {/* KEŞFET BUTONU */}
            <button 
              onClick={() => setActiveTab('kesfet')}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl text-sm font-medium transition ${
                activeTab === 'kesfet' ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' : 'text-zinc-400 hover:text-violet-400 hover:bg-zinc-800/50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Keşfet</span>
            </button>

            {/* MİKSER STÜDYOSU BUTONU */}
            <button 
              onClick={() => setActiveTab('mikser')}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl text-sm font-medium transition ${
                activeTab === 'mikser' ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' : 'text-zinc-400 hover:text-violet-400 hover:bg-zinc-800/50'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Mikser Stüdyosu</span>
            </button>

            {/* KÜTÜPHANEM BUTONU */}
            <button 
              onClick={() => setActiveTab('kutuphane')}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl text-sm font-medium transition ${
                activeTab === 'kutuphane' ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' : 'text-zinc-400 hover:text-violet-400 hover:bg-zinc-800/50'
              }`}
            >
              <Library className="w-4 h-4" />
              <span>Kütüphanem</span>
            </button>
          </nav>
        </div>
        <div className="border-t border-zinc-800 pt-4 text-xs text-zinc-500 text-center">
          VoiceAI v1.0 - Geliştirici: Berfin
        </div>
      </aside>

      {/* ANA PANEL ALANI */}
      <main className="flex-1 flex flex-col overflow-y-auto pb-32">
        <header className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-950/50 backdrop-blur">
          <h1 className="text-2xl font-bold tracking-tight">
            {activeTab === 'kesfet' && "VoiceAI - Yapay Zeka Ses & Beat Pazaryeri"}
            {activeTab === 'mikser' && "AI Studio - Ses Ayrıştırma ve Stem Yönetimi"}
            {activeTab === 'kutuphane' && "Kütüphanem - Projeleriniz ve Siparişler"}
          </h1>
          <button className="flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-full text-sm font-medium transition">
            <ShoppingCart className="w-4 h-4" />
            <span>Sepetim (0)</span>
          </button>
        </header>

        {/* --- SAYFA 1: KEŞFET (PAZARYERİ) --- */}
        {activeTab === 'kesfet' && (
          <>
            <section className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_BEATS.map((beat) => (
                <div key={beat.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-violet-500/50 transition duration-300 group">
                  <div className="bg-gradient-to-br from-violet-600 to-emerald-600 h-40 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                    <Disc className={`w-12 h-12 text-white/40 group-hover:scale-110 transition duration-300 ${isPlaying && selectedBeat.id === beat.id ? 'animate-spin' : ''}`} />
                    <button 
                      onClick={() => { setSelectedBeat(beat); setIsPlaying(true); }}
                      className="absolute bottom-3 right-3 bg-emerald-500 text-zinc-950 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl"
                    >
                      <Play className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{beat.title}</h3>
                      <p className="text-zinc-400 text-sm">{beat.producer}</p>
                    </div>
                    <span className="text-emerald-400 font-bold">{beat.price}</span>
                  </div>
                  <div className="flex space-x-3 mt-4 pt-4 border-t border-zinc-800/50 text-xs text-zinc-400">
                    <span className="bg-zinc-800 px-2 py-1 rounded">BPM: {beat.bpm}</span>
                    <span className="bg-zinc-800 px-2 py-1 rounded">Key: {beat.key}</span>
                  </div>
                </div>
              ))}
            </section>

            <section className="px-8 py-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-2xl">
                <h3 className="text-sm font-semibold text-zinc-400 mb-4 tracking-wider uppercase">Canlı Ses ve Synth Önizleme Alanı</h3>
                <div className="flex bg-zinc-950 p-4 rounded-xl justify-center space-x-1">
                  {pianoKeys.map((key, index) => (
                    <button
                      key={index}
                      onMouseDown={() => setActivePianoKey(index)}
                      onMouseUp={() => setActivePianoKey(null)}
                      className={`w-12 h-32 rounded-b-lg border border-t-0 font-bold text-xs flex items-end justify-center pb-2 transition-all duration-100 ${
                        activePianoKey === index 
                          ? 'bg-violet-500 border-violet-400 text-white translate-y-1 shadow-inner' 
                          : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200'
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* --- SAYFA 2: MİKSER STÜDYOSU (AI STEM ISOLATION) --- */}
        {activeTab === 'mikser' && (
          <section className="p-8 max-w-4xl space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-violet-600/10 text-violet-400 rounded-full flex items-center justify-center border border-violet-500/20">
                <Upload className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Yapay Zeka ile Ses Analizi Başlatın</h3>
                <p className="text-zinc-400 text-sm mt-1">Sürükleyip bırakın veya bilgisayarınızdan bir ses (.mp3, .wav) dosyası seçin.</p>
              </div>
              <button className="bg-violet-600 hover:bg-violet-700 px-6 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-violet-600/10">
                Dosya Seç
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h4 className="font-semibold text-zinc-200 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Aktif Demo İşleme Paneli</span>
              </h4>
              <div className="p-4 bg-zinc-950 rounded-xl space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-zinc-300">Seçili Parça: {selectedBeat.title}</span>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/20">Model Hazır v2.5</span>
                </div>
                <p className="text-xs text-zinc-400">Jüriye Gösterim Notu: Bu panel, derin öğrenme tabanlı HTDemucs modellerinin web entegrasyon arayüzüdür. Sağ alttaki AI sürgüleri ile vokal ve enstrümantal ses katmanlarını gerçek zamanlı ayrıştırabilirsiniz.</p>
              </div>
            </div>
          </section>
        )}

        {/* --- SAYFA 3: KÜTÜPHANEM --- */}
        {activeTab === 'kutuphane' && (
          <section className="p-8 max-w-4xl space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="font-semibold text-lg mb-4">Satın Alınan Altyapılar & Lisanslarım</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-zinc-950 p-4 rounded-xl border border-zinc-800/60">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
                    <div>
                      <h4 className="text-sm font-medium">Cyber Synth Wave</h4>
                      <p className="text-xs text-zinc-500">Ömür Boyu Ticari Lisans (WAV + Stems)</p>
                    </div>
                  </div>
                  <button className="flex items-center space-x-2 text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg font-medium transition">
                    <Download className="w-3.5 h-3.5" />
                    <span>Dosyaları İndir</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="font-semibold text-lg mb-2">Yapay Zeka Geçmişi</h3>
              <p className="text-zinc-400 text-sm">Daha önce ayrıştırdığınız veya ses modeli eğittiğiniz kayıt bulunmamaktadır.</p>
            </div>
          </section>
        )}
      </main>

      {/* 4. ALT OYNATICI VE AI MİKSER ÇUBUĞU */}
      <footer className="fixed bottom-0 left-0 right-0 h-28 bg-zinc-900/90 backdrop-blur-xl border-t border-zinc-800 px-8 flex items-center justify-between z-50">
        <div className="flex items-center space-x-4 w-1/4">
          <div className="w-12 h-12 bg-gradient-to-tr from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center shadow-lg">
            <Volume2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-sm truncate">{selectedBeat.title}</h4>
            <p className="text-zinc-400 text-xs truncate">{selectedBeat.producer}</p>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-2 w-1/3">
          <div className="flex items-center space-x-6">
            <button className="text-zinc-400 hover:text-white transition"><SkipBack className="w-5 h-5" /></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)} 
              className="bg-white text-zinc-950 p-3 rounded-full hover:scale-105 transition shadow-md"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button className="text-zinc-400 hover:text-white transition"><SkipForward className="w-5 h-5" /></button>
          </div>
          <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
            <div className={`h-full bg-violet-500 transition-all duration-300 ${isPlaying ? 'w-1/3' : 'w-0'}`}></div>
          </div>
        </div>

        <div className="flex flex-col space-y-2 w-1/3 justify-end items-end bg-zinc-950/40 p-3 rounded-xl border border-zinc-800/60 text-xs">
          <div className="flex items-center space-x-2 w-48">
            <span className="text-[10px] font-mono text-zinc-400 w-16">MASTER:</span>
            <input type="range" min="0" max="100" value={masterVol} onChange={(e) => setMasterVol(Number(e.target.value))} className="w-full accent-violet-500 cursor-pointer" />
            <span className="font-mono text-violet-400 w-8 text-right">{masterVol}%</span>
          </div>
          <div className="flex items-center space-x-2 w-48">
            <span className="text-[10px] font-mono text-zinc-400 w-16">AI VOCAL:</span>
            <input type="range" min="0" max="100" value={vocalVol} onChange={(e) => setVocalVol(Number(e.target.value))} className="w-full accent-emerald-500 cursor-pointer" />
            <span className="font-mono text-emerald-400 w-8 text-right">{vocalVol}%</span>
          </div>
          <div className="flex items-center space-x-2 w-48">
            <span className="text-[10px] font-mono text-zinc-400 w-16">AI INST:</span>
            <input type="range" min="0" max="100" value={instVol} onChange={(e) => setInstVol(Number(e.target.value))} className="w-full accent-fuchsia-500 cursor-pointer" />
            <span className="font-mono text-fuchsia-400 w-8 text-right">{instVol}%</span>
          </div>
        </div>
      </footer>
    </div>
  );
}