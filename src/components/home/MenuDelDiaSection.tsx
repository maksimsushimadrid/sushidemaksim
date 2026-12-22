import { memo } from 'react';
import { motion } from 'framer-motion';
import SafeImage from '../common/SafeImage';
import { triggerHaptic } from '../../utils/haptics';

const ENTRANTES = [
    'Nigiri de salmón (2 un.)',
    'Rollitos de primavera (8 un.)',
    'Gyozas con carne y verdura (4 un.)',
    'Fingers de mozzarella (6 un.)',
    'Ensalada wakame',
];

const BEBIDAS = [
    {
        label: 'Refresco',
        image: 'https://lmuytpvktanykcubpodh.supabase.co/storage/v1/object/public/images/menu/1776695341777-568.webp',
    },
    {
        label: 'Cerveza',
        image: 'https://lmuytpvktanykcubpodh.supabase.co/storage/v1/object/public/images/menu/1776694804337-520.webp',
    },
    {
        label: 'Vino',
        image: 'https://lmuytpvktanykcubpodh.supabase.co/storage/v1/object/public/images/menu/1777367599930-835.webp',
    },
];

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

            <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 md:py-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header + Price */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
                        <div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                Menú del día{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 italic">
                                    para dos personas
                                </span>
                            </h2>

                            <p className="mt-3 text-sm sm:text-base font-bold text-zinc-300 tracking-wide whitespace-nowrap">
                                Sábado y Domingo · 13:00 – 16:00
                            </p>
                        </div>

                        <div className="shrink-0 md:text-right">
                            <p className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 leading-none tracking-tight">
                                Solo 22€
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-zinc-400 mt-1">
                                por persona
                            </p>
                        </div>
                    </div>

                    {/* Courses */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mt-8">
                        {/* 1. Dos entrantes para elegir */}
                        <div>
                            <span className="text-[11px] font-black uppercase tracking-widest text-orange-400 block">
                                Primer paso
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black text-white mt-1 mb-4">
                                Dos entrantes para elegir
                            </h3>
                            <ul className="space-y-2.5 text-sm sm:text-base text-zinc-200 font-medium">
                                {ENTRANTES.map(item => (
                                    <li key={item} className="flex items-baseline gap-2.5">
                                        <span className="text-orange-400 font-bold">·</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Column: Principal + Bebidas + Postre */}
                        <div className="space-y-6">
                            <div className="pb-5 border-b border-white/10">
                                <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 block">
                                    Principal
                                </span>
                                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                                    32 piezas de sushi para compartir
                                </h3>
                            </div>

                            <div className="pb-5 border-b border-white/10">
                                <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 block">
                                    Para acompañar
                                </span>
                                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                                    Dos bebidas
                                </h3>
                                <div className="mt-3 flex items-start gap-5 sm:gap-7">
                                    {BEBIDAS.map(bebida => (
                                        <div
                                            key={bebida.label}
                                            className="flex flex-col items-center text-center"
                                        >
                                            <SafeImage
                                                src={bebida.image}
                                                alt={bebida.label}
                                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover"
                                                loading="lazy"
                                            />
                                            <span className="mt-2 text-xs sm:text-sm font-semibold text-zinc-200">
                                                {bebida.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 block">
                                    Postre
                                </span>
                                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                                    Mochi de diferentes sabores (2 un.)
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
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
