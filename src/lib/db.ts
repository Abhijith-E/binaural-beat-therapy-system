import Dexie, { Table } from 'dexie';

export interface SessionRecord {
    id?: number;
    timestamp: Date;
    presetId: string;
    presetName: string;
    duration: number; // minutes scheduled
    actualDuration: number; // seconds
    startPainLevel: number;
    endPainLevel: number;
    improvement: number;
    notes: string;
    completed: boolean;
    headacheType?: string; // Optional for now
}

export class NeuroReliefDB extends Dexie {
    sessions!: Table<SessionRecord>;

    constructor() {
        super('NeuroReliefDB');
        this.version(1).stores({
            sessions: '++id, timestamp, presetId, completed, improvement'
        });
    }
}

export const db = new NeuroReliefDB();
