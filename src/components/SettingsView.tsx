import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Save, X, ArrowLeft, Target, Scale, Ruler, Calendar, Check, Brain, Zap, Activity } from 'lucide-react';

export interface UserProfile {
    name: string;
    age: string;
    weight: string;
    height: string;
    goal: string;
}

interface SettingsViewProps {
    profile: UserProfile;
    onSave: (updatedProfile: UserProfile) => void;
    onClose: () => void;
}

const goals = [
    { id: 'longevity', label: 'Longevity & Cellular Repair', icon: <Shield size={18} />, color: 'emerald' },
    { id: 'performance', label: 'Peak Cognitive Performance', icon: <Brain size={18} />, color: 'purple' },
    { id: 'metabolic', label: 'Metabolic Harmonization', icon: <Zap size={18} />, color: 'yellow' },
    { id: 'recovery', label: 'Systemic Recovery Optima', icon: <Activity size={18} />, color: 'rose' }
];

const SettingsView: React.FC<SettingsViewProps> = ({ profile, onSave, onClose }) => {
    const [formData, setFormData] = useState<UserProfile>(profile);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="col-span-12 max-w-4xl mx-auto w-full pb-20"
        >
            <header className="mb-12">
                <button
                    onClick={onClose}
                    className="mb-4 text-xs font-mono text-primary hover:text-primary/80 flex items-center gap-2 transition-colors uppercase tracking-widest"
                >
                    <ArrowLeft size={14} />
                    RETURN_TO_SYSTEM
                </button>
                <div className="flex items-center gap-4">
                    <div className="p-4 rounded-2xl bg-primary/10 text-primary glow-border">
                        <Shield size={32} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold text-white tracking-tight uppercase">User Credentials</h2>
                        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase mt-1">Identity Protocol v4.0 // Secure_Access_Level_01</p>
                    </div>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Personal Information */}
                <div className="glass-panel p-8 rounded-3xl border-slate-700/30 space-y-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <User size={16} className="text-primary" />
                        CORE_IDENTITY
                    </h3>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors font-mono text-sm"
                                placeholder="ENTER_NAME"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider ml-1">Biological Age</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input
                                    type="number"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors font-mono text-sm"
                                    placeholder="AGE"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Biometrics */}
                <div className="glass-panel p-8 rounded-3xl border-slate-700/30 space-y-6">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Target size={16} className="text-secondary" />
                            BIOMETRIC_DATA
                        </h3>
                        {(() => {
                            const w = parseFloat(formData.weight);
                            const h = parseFloat(formData.height) / 100;
                            if (w > 0 && h > 0) {
                                const bmi = (w / (h * h)).toFixed(1);
                                const bmiVal = parseFloat(bmi);
                                let category = { label: 'UNDERWEIGHT', color: 'text-blue-400', bg: 'bg-blue-400' };
                                if (bmiVal >= 30) category = { label: 'OBESE', color: 'text-rose-500', bg: 'bg-rose-500' };
                                else if (bmiVal >= 25) category = { label: 'OVERWEIGHT', color: 'text-yellow-500', bg: 'bg-yellow-500' };
                                else if (bmiVal >= 18.5) category = { label: 'NORMAL', color: 'text-emerald-400', bg: 'bg-emerald-400' };

                                return (
                                    <div className="flex items-center gap-3">
                                        <div className="text-right">
                                            <p className="text-[9px] font-mono text-slate-500 uppercase">BMI_INDEX</p>
                                            <p className="text-sm font-bold text-white font-mono">{bmi}</p>
                                        </div>
                                        <div className={`px-2 py-0.5 rounded text-[9px] font-bold ${category.bg}/10 ${category.color} border border-${category.color.split('-')[1]}-500/20`}>
                                            {category.label}
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        })()}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider ml-1">Weight (kg)</label>
                            <div className="relative">
                                <Scale className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input
                                    type="number"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors font-mono text-sm"
                                    placeholder="KG"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider ml-1">Height (cm)</label>
                            <div className="relative">
                                <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input
                                    type="number"
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors font-mono text-sm"
                                    placeholder="CM"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider ml-1">Primary Optimization Goal</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {goals.map((goal) => {
                                const isSelected = formData.goal === goal.id;
                                const colorMap: any = {
                                    emerald: isSelected ? 'bg-emerald-500 border-emerald-500/50' : 'bg-slate-900/30 border-slate-800',
                                    purple: isSelected ? 'bg-purple-500 border-purple-500/50' : 'bg-slate-900/30 border-slate-800',
                                    yellow: isSelected ? 'bg-yellow-500 border-yellow-500/50' : 'bg-slate-900/30 border-slate-800',
                                    rose: isSelected ? 'bg-rose-500 border-rose-500/50' : 'bg-slate-900/30 border-slate-800'
                                };

                                return (
                                    <button
                                        key={goal.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, goal: goal.id })}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left group ${isSelected
                                            ? `ring-1 ring-${goal.color}-500/30 shadow-[0_0_15px_rgba(0,0,0,0.3)]`
                                            : 'hover:border-slate-700'
                                            } ${colorMap[goal.color]}`}
                                    >
                                        <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'}`}>
                                            {goal.icon}
                                        </div>
                                        <div className="flex-1">
                                            <p className={`text-[10px] font-bold leading-none uppercase tracking-tight ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                                                {goal.label.split(' & ')[0].split(' ')[0]}
                                            </p>
                                            <p className={`text-[9px] mt-0.5 opacity-60 line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                                                {goal.label}
                                            </p>
                                        </div>
                                        {isSelected && <Check size={14} className="text-white" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 flex justify-end gap-4 mt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-8 py-4 rounded-2xl bg-slate-800/50 text-slate-300 font-bold hover:bg-slate-800 transition-all uppercase tracking-widest text-xs border border-slate-700"
                    >
                        ABORT_CHANGES
                    </button>
                    <button
                        type="submit"
                        className="px-8 py-4 rounded-2xl bg-primary text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all uppercase tracking-widest text-xs flex items-center gap-2"
                    >
                        <Save size={16} />
                        UPDATE_CREDENTIALS
                    </button>
                </div>
            </form>

            <div className="mt-12 p-6 glass-panel rounded-3xl border-dashed border-slate-700 flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Shield size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-white mb-1 tracking-tight">Data Sovereignty Protocol</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Your biometric and identity credentials are encrypted at the edge. Pulse Sense operates under the "Privacy by Default" architecture—none of your sensitive data leaves this local interface unless explicitly synced with authorized nodes.
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingsView;
