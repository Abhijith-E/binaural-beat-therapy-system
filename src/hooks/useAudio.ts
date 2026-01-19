import { useEffect, useRef, useState, useCallback } from 'react';
import { BinauralBeatEngine } from '@/audio/BinauralBeatEngine';

export const useAudio = () => {
    const engineRef = useRef<BinauralBeatEngine | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);

    useEffect(() => {
        engineRef.current = new BinauralBeatEngine();
        return () => {
            engineRef.current?.stop(0);
        };
    }, []);

    const play = useCallback((baseFreq: number, binauralFreq: number) => {
        if (engineRef.current) {
            // Resume context if needed (handled in engine start)
            engineRef.current.start(baseFreq, binauralFreq);
            engineRef.current.setVolume(volume);
            setIsPlaying(true);
        }
    }, [volume]);

    const stop = useCallback(() => {
        if (engineRef.current) {
            engineRef.current.stop();
            setIsPlaying(false);
        }
    }, []);

    const changeVolume = useCallback((newVolume: number) => {
        setVolume(newVolume);
        if (engineRef.current) {
            engineRef.current.setVolume(newVolume);
        }
    }, []);

    const changeFrequency = useCallback((baseFreq: number, binauralFreq: number) => {
        if (engineRef.current) {
            engineRef.current.setFrequency(baseFreq, binauralFreq);
        }
    }, []);

    return {
        play,
        stop,
        setVolume: changeVolume,
        setFrequency: changeFrequency,
        volume,
        isPlaying,
        engine: engineRef.current // Expose for advanced usage/viz
    };
};
