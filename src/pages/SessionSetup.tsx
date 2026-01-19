import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { FREQUENCY_PRESETS, FrequencyPreset } from '@/types/audio.types';

export function SessionSetup() {
    const navigate = useNavigate();
    const [selectedPreset, setSelectedPreset] = useState<FrequencyPreset | null>(null);
    const [painLevel, setPainLevel] = useState(5);
    const [duration, setDuration] = useState(15);

    const startSession = () => {
        if (!selectedPreset) return;
        // In a real app we would save setup state to store here
        // For now we pass via state location or URL params, or simple store
        // Let's assume we'll use a store later. For now, navigate.
        navigate('/session/active', {
            state: {
                preset: selectedPreset,
                duration,
                startPainLevel: painLevel
            }
        });
    };

    return (
        <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => navigate(-1)} className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </button>

            <header>
                <h1 className="text-3xl font-bold">Session Setup</h1>
                <p className="text-muted-foreground">Customize your therapy session</p>
            </header>

            {/* 1. Pain Level */}
            <section className="space-y-4">
                <label className="text-lg font-semibold block">Current Pain Level (0-10)</label>
                <div className="bg-card border border-border p-6 rounded-2xl space-y-6">
                    <div className="flex justify-between items-end">
                        <span className="text-4xl">
                            {painLevel === 0 ? '😊' : painLevel < 4 ? '😐' : painLevel < 7 ? '😟' : '😫'}
                        </span>
                        <span className={`text-4xl font-bold ${painLevel < 4 ? 'text-green-500' : painLevel < 7 ? 'text-yellow-500' : 'text-red-500'
                            }`}>{painLevel}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="10"
                        step="1"
                        value={painLevel}
                        onChange={(e) => setPainLevel(parseInt(e.target.value))}
                        className="w-full h-4 rounded-lg appearance-none cursor-pointer bg-secondary accent-primary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>No Pain</span>
                        <span>Severe</span>
                    </div>
                </div>
            </section>

            {/* 2. Frequency/Type */}
            <section className="space-y-4">
                <label className="text-lg font-semibold block">Headache Type / Frequency</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {FREQUENCY_PRESETS.map(preset => (
                        <button
                            key={preset.id}
                            onClick={() => setSelectedPreset(preset)}
                            className={`p-4 rounded-xl text-left border-2 transition-all ${selectedPreset?.id === preset.id
                                    ? 'border-primary bg-primary/10'
                                    : 'border-transparent bg-card hover:bg-secondary'
                                }`}
                        >
                            <div className="font-bold text-primary">{preset.name}</div>
                            <div className="text-sm text-foreground/80">{preset.description}</div>
                            <div className="text-xs text-muted-foreground mt-2">{preset.binauralFreq} Hz ({preset.category})</div>
                        </button>
                    ))}
                </div>
            </section>

            {/* 3. Duration */}
            <section className="space-y-4">
                <label className="text-lg font-semibold block">Duration</label>
                <div className="flex space-x-4">
                    {[10, 15, 20, 30].map(mins => (
                        <button
                            key={mins}
                            onClick={() => setDuration(mins)}
                            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${duration === mins
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-card border border-border hover:bg-secondary'
                                }`}
                        >
                            {mins} min
                        </button>
                    ))}
                </div>
            </section>

            <button
                onClick={startSession}
                disabled={!selectedPreset}
                className="w-full py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
            >
                <Play className="w-5 h-5 fill-current" />
                <span>Begin Therapy</span>
            </button>
        </div>
    );
}
