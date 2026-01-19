export interface BinauralBeatParams {
    baseFreq: number;
    binauralFreq: number;
    volume: number;
    isPlaying: boolean;
}

export interface FrequencyPreset {
    id: string;
    name: string;
    category: 'Delta' | 'Theta' | 'Alpha' | 'Beta';
    description: string;
    baseFreq: number;
    binauralFreq: number;
}

export const FREQUENCY_PRESETS: FrequencyPreset[] = [
    {
        id: 'delta-sleep',
        name: 'Deep Sleep',
        category: 'Delta',
        description: 'Deep pain suppression and sleep',
        baseFreq: 200,
        binauralFreq: 0.5
    },
    {
        id: 'theta-migraine',
        name: 'Migraine Relief',
        category: 'Theta',
        description: 'Primary frequency for migraine relief',
        baseFreq: 200,
        binauralFreq: 6
    },
    {
        id: 'alpha-tension',
        name: 'Tension Relief',
        category: 'Alpha',
        description: 'Relief for tension headaches',
        baseFreq: 200,
        binauralFreq: 10
    },
    {
        id: 'beta-focus',
        name: 'Alert Relaxation',
        category: 'Beta',
        description: 'For sinus headaches and focus',
        baseFreq: 200,
        binauralFreq: 15
    }
];
