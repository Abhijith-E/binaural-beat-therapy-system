import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { FrequencyPreset } from '@/types/audio.types';
import { db } from '@/lib/db';

export function PostSession() {
    const navigate = useNavigate();
    const location = useLocation();
    const { preset, duration, startPainLevel } = location.state as { preset: FrequencyPreset; duration: number; startPainLevel: number } || {};

    const [endPainLevel, setEndPainLevel] = useState(Math.max(0, startPainLevel - 2)); // Default to some improvement
    const [notes, setNotes] = useState('');

    if (!preset) {
        // Fallback if accessed directly
        return <div className="p-10 text-center"><button onClick={() => navigate('/')} className="text-primary hover:underline">Return Home</button></div>;
    }

    const handleSave = async () => {
        try {
            await db.sessions.add({
                timestamp: new Date(),
                presetId: preset.id,
                presetName: preset.name,
                duration,
                actualDuration: duration * 60, // Simplified for now
                startPainLevel,
                endPainLevel,
                improvement,
                notes,
                completed: true
            });
            navigate('/', { replace: true });
        } catch (error) {
            console.error('Failed to save session', error);
            alert('Failed to save session data');
        }
    };

    const improvement = startPainLevel - endPainLevel;
    const isSignificant = improvement >= 2;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-10 animate-in fade-in duration-700">
            <div className="w-full max-w-lg space-y-10">

                <header className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 text-green-500 mb-4 animate-bounce">
                        <Check className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-bold">Session Complete</h1>
                    <p className="text-muted-foreground">Great job taking time for yourself.</p>
                </header>

                <section className="bg-card border border-border p-6 rounded-2xl space-y-6 shadow-lg">
                    <h2 className="text-xl font-semibold">How do you feel now?</h2>

                    <div className="space-y-6">
                        <div className="flex justify-between items-end">
                            <span className="text-4xl">
                                {endPainLevel === 0 ? '😊' : endPainLevel < 4 ? '🙂' : endPainLevel < 7 ? '😐' : '😟'}
                            </span>
                            <div className="text-right">
                                <span className="text-4xl font-bold">{endPainLevel}</span>
                                <span className="text-sm text-muted-foreground ml-2">/ 10</span>
                            </div>
                        </div>

                        <input
                            type="range"
                            min="0"
                            max="10"
                            step="1"
                            value={endPainLevel}
                            onChange={(e) => setEndPainLevel(parseInt(e.target.value))}
                            className="w-full h-4 rounded-lg appearance-none cursor-pointer bg-secondary accent-primary"
                        />

                        {improvement > 0 && (
                            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-500 text-center font-medium">
                                {isSignificant ? '🎉 Significant Improvement!' : '📉 Pain Reduced'}
                                <span className="block text-xs opacity-70 mt-1">
                                    Down from {startPainLevel} to {endPainLevel}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Notes (Optional)</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Any observations about triggers or sensations..."
                            className="w-full h-24 p-3 rounded-xl bg-secondary/50 border-transparent focus:border-primary resize-none placeholder:text-muted-foreground/50"
                        />
                    </div>
                </section>

                <button
                    onClick={handleSave}
                    className="w-full py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg shadow-xl hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
                >
                    <span>Save Result</span>
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
