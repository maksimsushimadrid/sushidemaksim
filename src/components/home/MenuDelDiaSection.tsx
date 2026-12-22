import { memo } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    Clock,
    Utensils,
    Fish,
    Wine,
    IceCream,
    CheckCircle2,
    Sparkles,
} from 'lucide-react';
import { triggerHaptic } from '../../utils/haptics';

const ENTRANTES = [
    'Nigiri de salmón (2 un.)',
    'Rollitos de primavera (8 un.)',
    'Gyozas con carne y verdura (4 un.)',
    'Fingers de mozzarella (6 un.)',
    'Ensalada wakame',
];

const BEBIDAS = ['Refresco', 'Cerveza', 'Vino'];

export const MenuDelDiaSection = memo(function MenuDelDiaSection() {
    const handleReserve = () => {
        triggerHaptic();
        window.dispatchEvent(new CustomEvent('open:reservation'));
    };

    return (
        <section
            id="menu-del-dia"
            className="w-full relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black border-b border-white/10 scroll-mt-24"
            aria-label="Menú del día para dos personas"
        >
            {/* Ambient background glows */}
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl bg-gradient-to-br from-zinc-900/95 via-neutral-950 to-black border border-orange-500/30 shadow-[0_25px_70px_-15px_rgba(249,115,22,0.2)] p-6 sm:p-10 md:p-12"
                >
                    {/* Top Header + Price */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-wider mb-3">
                                <Sparkles size={13} />
                                <span>Especial Fin de Semana</span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                Menú del día{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 italic">
                                    para dos personas
                                </span>
                            </h2>

                            <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-4 text-sm sm:text-base font-bold text-zinc-300">
                                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                                    <Calendar size={16} className="text-orange-400" />
                                    <span>Sábado y Domingo</span>
                                </span>
                                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                                    <Clock size={16} className="text-amber-400" />
                                    <span>13:00 – 16:00</span>
                                </span>
                            </div>
                        </div>

                        {/* Price Callout */}
                        <div className="shrink-0 self-start md:self-center flex flex-col items-center justify-center px-7 py-5 rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-2xl shadow-orange-600/30 border border-amber-300/40 rotate-[-2deg]">
                            <span className="text-4xl sm:text-5xl font-black leading-none tracking-tight">
                                22€
                            </span>
                            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest mt-1 opacity-95">
                                por persona
                            </span>
                        </div>
                    </div>

                    {/* Courses Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8">
                        {/* 1. Dos entrantes para elegir */}
                        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 hover:border-orange-500/30 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                                    <Utensils size={20} />
                                </div>
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 block">
                                        Primer paso
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-black text-white">
                                        Dos entrantes para elegir
                                    </h3>
                                </div>
                            </div>
                            <ul className="space-y-2.5">
                                {ENTRANTES.map(item => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2.5 text-sm sm:text-base text-zinc-200 font-medium"
                                    >
                                        <CheckCircle2
                                            size={16}
                                            className="text-orange-400 shrink-0"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Column: Principal + Bebidas + Postre */}
                        <div className="flex flex-col gap-5 sm:gap-6">
                            {/* 2. Principal */}
                            <div className="rounded-2xl bg-gradient-to-r from-orange-500/10 to-amber-500/5 border border-orange-500/30 p-5 sm:p-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                                        <Fish size={20} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
                                            Principal
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-black text-white">
                                            32 piezas de sushi para compartir
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Dos bebidas */}
                            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 hover:border-orange-500/30 transition-colors">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                                        <Wine size={20} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
                                            Para acompañar
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-black text-white">
                                            Dos bebidas
                                        </h3>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {BEBIDAS.map(bebida => (
                                        <span
                                            key={bebida}
                                            className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-bold text-zinc-200"
                                        >
                                            {bebida}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* 4. Postre */}
                            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 hover:border-orange-500/30 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                                        <IceCream size={20} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block">
                                            Postre
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-black text-white">
                                            Mochi de diferentes sabores (2 un.)
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-zinc-400 font-medium text-center sm:text-left">
                            Disponible en sala los{' '}
                            <strong className="text-white">
                                sábados y domingos de 13:00 a 16:00
                            </strong>
                            . ¡Reserva tu mesa para disfrutarlo!
                        </p>
                        <button
                            type="button"
                            onClick={handleReserve}
                            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-orange-600/25 active:scale-95 transition-all cursor-pointer border-none"
                        >
                            Reservar Mesa
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
});
