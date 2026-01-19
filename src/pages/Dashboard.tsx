import { Link } from 'react-router-dom';
import { Play, TrendingUp, Calendar } from 'lucide-react';
import { FREQUENCY_PRESETS } from '@/types/audio.types';

export function Dashboard() {
    const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
            <header className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                    {greeting}
                </h1>
                <p className="text-muted-foreground text-lg">
                    Ready for your relief session today?
                </p>
            </header>

            {/* Quick Start Card */}
            <section>
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-background border border-primary/20 p-8 md:p-10 shadow-lg">
                    <div className="relative z-10 flex flex-col items-start space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Quick Relief</h2>
                            <p className="text-muted-foreground max-w-md">
                                Start a 15-minute standard session designed for immediate tension reduction.
                            </p>
                        </div>

                        <Link
                            to="/session/setup"
                            className="group flex items-center space-x-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/25 hover:scale-105 transition-transform active:scale-95"
                        >
                            <Play className="w-5 h-5 fill-current" />
                            <span>Start Session</span>
                        </Link>
                    </div>

                    {/* Decorative Background Element */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50" />
                </div>
            </section>

            {/* Recent & Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold flex items-center space-x-2">
                            <TrendingUp className="w-5 h-5 text-green-400" />
                            <span>Your Progress</span>
                        </h3>
                    </div>
                    <div className="h-32 flex items-center justify-center text-muted-foreground text-sm bg-secondary/30 rounded-xl">
                        Connect data to see pain trends
                    </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold flex items-center space-x-2">
                            <Calendar className="w-5 h-5 text-blue-400" />
                            <span>Recent Sessions</span>
                        </h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm p-3 bg-secondary/50 rounded-lg">
                            <span className="text-muted-foreground">Complete your first session</span>
                            <Link to="/session/setup" className="text-primary font-medium hover:underline">Start</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Education/Presets Teaser */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Explore Frequencies</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {FREQUENCY_PRESETS.map(preset => (
                        <div key={preset.id} className="p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors cursor-default">
                            <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{preset.category}</div>
                            <div className="font-bold mb-1">{preset.name}</div>
                            <div className="text-xs text-muted-foreground line-clamp-2">{preset.description}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
