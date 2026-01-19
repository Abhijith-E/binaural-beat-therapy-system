import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function BreathingGuide({ isActive = false }: { isActive?: boolean }) {
    const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

    useEffect(() => {
        if (!isActive) return;

        // 4-7-8 Breathing Pattern
        // 4s In, 7s Hold, 8s Out
        const intervals = {
            in: 4000,
            hold: 7000,
            out: 8000
        };

        let timer: any;

        const runCycle = () => {
            setPhase('in');
            timer = setTimeout(() => {
                setPhase('hold');
                timer = setTimeout(() => {
                    setPhase('out');
                    timer = setTimeout(runCycle, intervals.out);
                }, intervals.hold);
            }, intervals.in);
        };

        runCycle();

        return () => clearTimeout(timer);
    }, [isActive]);

    if (!isActive) return (
        <div className="w-64 h-64 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border-4 border-primary/20 flex items-center justify-center">
                <span className="text-muted-foreground">Ready</span>
            </div>
        </div>
    );

    return (
        <div className="w-64 h-64 relative flex items-center justify-center">
            {/* Outer Guide Circle */}
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />

            {/* Animated Circle */}
            <motion.div
                className="w-full h-full bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                animate={{
                    scale: phase === 'in' ? 1 : phase === 'out' ? 0.5 : 1,
                    opacity: phase === 'hold' ? 0.8 : 0.6
                }}
                transition={{
                    duration: phase === 'in' ? 4 : phase === 'hold' ? 0.2 : 8,
                    ease: "easeInOut"
                }}
            >
                <AnimatePresence mode="wait">
                    <motion.span
                        key={phase}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-2xl font-bold text-white drop-shadow-md"
                    >
                        {phase === 'in' ? 'Inhale' : phase === 'hold' ? 'Hold' : 'Exhale'}
                    </motion.span>
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
