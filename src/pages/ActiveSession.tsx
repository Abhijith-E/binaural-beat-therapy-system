import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, Pause, Play, Volume2 } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';
import { FrequencyPreset } from '@/types/audio.types';
import { BreathingGuide } from '@/components/session/BreathingGuide';

export function ActiveSession() {
    const navigate = useNavigate();
    const location = useLocation();
    const { preset, duration } = location.state as { preset: FrequencyPreset; duration: number; startPainLevel: number } || {};

    const { play, stop, setVolume, volume } = useAudio();
    const [timeLeft, setTimeLeft] = useState(duration * 60);
    const [isActive, setIsActive] = useState(false);

    // Initial Start
    useEffect(() => {
        if (!preset) {
            navigate('/session/setup');
            return;
        }
        // Auto start
        play(preset.baseFreq, preset.binauralFreq);
        setIsActive(true);

        return () => {
            stop();
        };
    }, [preset, duration]);

    // Timer
    useEffect(() => {
        let interval: any;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            // Session complete
            setIsActive(false);
            stop();
            navigate('/session/post', { state: { ...location.state, completed: true } });
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const togglePlay = () => {
        if (isActive) {
            setIsActive(false);
            stop(); // Actually stop audio or just pause timer? 
            // For binaural beats, "pause" usually means silence. 
            // We'll stop the engine for now.
        } else {
            if (preset) play(preset.baseFreq, preset.binauralFreq);
            setIsActive(true);
        }
    };

    const endSession = () => {
        stop();
        navigate('/');
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (!preset) return null;

    return (
        <div className="h-[calc(100vh-80px)] md:h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Visual Effect */}
            <div className={`absolute inset-0 bg-${preset.category === 'Delta' ? 'blue' : 'purple'}-900/20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent animate-pulse duration-[4000ms]`} />

            <div className="z-10 w-full max-w-md space-y-12 text-center">
                <div className="space-y-2">
                    <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground">{preset.name} Mode</h2>
                    <div className="text-8xl font-variant-numeric tabular-nums font-light tracking-tighter">
                        {formatTime(timeLeft)}
                    </div>
                </div>

                {/* Breathing Guide */}
                <div className="flex justify-center flex-grow py-8">
                    <BreathingGuide isActive={isActive} />
                </div>

                {/* Controls */}
                <div className="space-y-8">
                    <div className="flex items-center justify-center space-x-8">
                        <button
                            onClick={endSession}
                            className="p-4 rounded-full bg-secondary text-muted-foreground hover:bg-destructive hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <button
                            onClick={togglePlay}
                            className="p-8 rounded-full bg-primary text-primary-foreground shadow-2xl hover:scale-105 transition-transform active:scale-95"
                        >
                            {isActive ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                        </button>

                        {/* Placeholder for Volume Modal trigger */}
                        <button className="p-4 rounded-full bg-secondary text-muted-foreground hover:text-foreground">
                            <Volume2 className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="w-full max-w-xs mx-auto">
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
