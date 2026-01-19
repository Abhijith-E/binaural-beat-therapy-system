import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { format } from 'date-fns';
import { ArrowLeft, Trash2, TrendingDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function History() {
    const navigate = useNavigate();
    const sessions = useLiveQuery(() => db.sessions.orderBy('timestamp').reverse().toArray());

    const deleteSession = async (id: number) => {
        if (confirm('Are you sure you want to delete this session?')) {
            await db.sessions.delete(id);
        }
    };

    if (!sessions) return <div className="p-10 text-center">Loading history...</div>;

    const chartData = sessions.slice().reverse().map(s => ({
        ...s,
        dateFormatted: format(new Date(s.timestamp), 'MM/dd')
    }));

    return (
        <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-8 animate-in fade-in">
            <header className="flex items-center space-x-4">
                <button onClick={() => navigate('/')} className="md:hidden p-2 -ml-2">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-3xl font-bold">Session History</h1>
            </header>

            {sessions.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                    <p className="text-muted-foreground">No sessions recorded yet.</p>
                    <button onClick={() => navigate('/session/setup')} className="mt-4 text-primary font-bold hover:underline">
                        Start your first session
                    </button>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Pain Trend Chart */}
                    <div className="bg-card border border-border p-6 rounded-2xl h-80">
                        <h3 className="font-semibold mb-6">Pain Level History</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                                <XAxis
                                    dataKey="dateFormatted"
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    domain={[0, 10]}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                                    labelFormatter={(label, payload) => {
                                        if (payload && payload.length > 0) {
                                            return format(new Date((payload[0].payload as any).timestamp), 'PPP p');
                                        }
                                        return label;
                                    }}
                                />
                                <Line type="monotone" dataKey="startPainLevel" stroke="#ef4444" strokeWidth={2} name="Start Pain" dot={false} />
                                <Line type="monotone" dataKey="endPainLevel" stroke="#22c55e" strokeWidth={2} name="End Pain" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid gap-4">
                        {sessions.map((session) => (
                            <div key={session.id} className="bg-card border border-border p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-bold text-lg">{session.presetName}</span>
                                        {session.completed && <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">Completed</span>}
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {format(new Date(session.timestamp), 'PPP p')} • {Math.round(session.actualDuration / 60)} min
                                    </div>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="text-center">
                                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Pain</div>
                                            <div className="font-mono font-bold">
                                                {session.startPainLevel} <span className="text-muted-foreground">→</span> {session.endPainLevel}
                                            </div>
                                        </div>

                                        {session.improvement > 0 && (
                                            <div className="flex items-center text-green-500 bg-green-500/10 px-3 py-1 rounded-lg">
                                                <TrendingDown className="w-4 h-4 mr-1" />
                                                <span className="font-bold">{session.improvement}</span>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => session.id && deleteSession(session.id)}
                                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
