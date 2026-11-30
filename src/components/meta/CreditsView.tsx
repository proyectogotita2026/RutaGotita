import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, RotateCcw, Sparkles, Heart, GraduationCap } from 'lucide-react';
import {
  mapBg,
  logoUniversidad,
  logoHospital,
  logoBancoLeche,
  logoPromocionSalud,
  gotaGenerosaImg,
} from '../../assets/images';

interface CreditsViewProps {
  isLowHeight: boolean;
  onBackToMeta: () => void;
  onBackToMap: () => void;
  onRequestRestart: () => void;
}

export const CreditsView: React.FC<CreditsViewProps> = ({
  isLowHeight,
  onBackToMeta,
  onBackToMap,
  onRequestRestart,
}) => {
  return (
    <motion.div
      key="credits-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="relative z-20 w-full h-full flex flex-col justify-between overflow-hidden select-none bg-[#FFF8F3]"
    >
      {/* ======================================================== */}
      {/* 1. FONDO ACUARELA VIVO COHESIVO CON EL RESTO DE LA APP   */}
      {/* ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src={mapBg}
          alt=""
          className="w-full h-full object-cover filter blur-[9px] scale-105 opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0F2FE]/85 via-[#FFF8F3]/85 to-[#FFE3F0]/90" />

        {/* Destellos suaves flotantes en bordes */}
        {!isLowHeight && (
          <>
            <motion.div
              animate={{ y: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute top-16 left-[6%] text-[#F6A6C9]"
            >
              <Heart size={34} className="fill-[#FFE3F0]" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 8, 0], opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="hidden sm:block absolute bottom-16 right-[7%] text-[#FFD36E]"
            >
              <Sparkles size={36} />
            </motion.div>
          </>
        )}
      </div>

      {/* ======================================================== */}
      {/* 2. HEADER COMPACTO SUPERIOR                              */}
      {/* ======================================================== */}
      <div
        className={`relative z-30 w-full px-3 sm:px-6 lg:px-10 shrink-0 ${
          isLowHeight ? 'pt-1.5' : 'pt-2 sm:pt-3'
        }`}
      >
        <header
          className={`max-w-6xl xl:max-w-7xl mx-auto w-full flex items-center justify-between ${
            isLowHeight ? 'h-9' : 'h-11 sm:h-12'
          }`}
        >
          <button
            type="button"
            onClick={onBackToMeta}
            className="h-8 sm:h-10 px-3 sm:px-4 rounded-full bg-white/95 border border-white shadow-sm hover:bg-white text-[#6B4FA8] inline-flex items-center gap-1.5 font-fredoka font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer"
            title="Volver a la Meta"
          >
            <ArrowLeft size={15} className="stroke-[2.5]" />
            <span>Meta</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1 rounded-full bg-white/95 border border-[#F6A6C9] shadow-sm">
            <Heart size={13} className="fill-[#D9609A] text-[#D9609A]" />
            <span className="font-black font-fredoka text-[#3B2A5C] text-xs sm:text-sm">
              Créditos · <span className="text-[#D9609A]">La Ruta de la Gotita</span>
            </span>
          </div>

          <div className="w-16 sm:w-20" />
        </header>
      </div>

      {/* ======================================================== */}
      {/* 3. ESCENA PRINCIPAL EN 2 COLUMNAS (Móvil + Desktop)      */}
      {/* ======================================================== */}
      <main
        className={`relative z-20 flex-1 min-h-0 w-full max-w-6xl xl:max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 flex items-center justify-center overflow-hidden ${
          isLowHeight ? 'py-1' : 'py-2 sm:py-4'
        }`}
      >
        <div
          className={`w-full h-full flex items-center justify-center ${
            isLowHeight
              ? 'flex-row gap-4'
              : 'flex-col md:flex-row gap-2 sm:gap-5 md:gap-8 lg:gap-12'
          }`}
        >
          {/* ---------------------------------------------------- */}
          {/* COLUMNA IZQUIERDA: Gotita Generosa + Globo de cierre */}
          {/* ---------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`flex flex-col items-center justify-center shrink-0 relative ${
              isLowHeight
                ? 'w-[28%] h-full'
                : 'w-full md:w-[36%] lg:w-[38%] md:h-full'
            }`}
          >
            {/* Globo de diálogo tierno (oculto en vertical muy pequeño para ahorrar altura) */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className={`relative rounded-2xl sm:rounded-3xl bg-white/95 border-2 border-[#F6A6C9] shadow-sm text-center ${
                isLowHeight
                  ? 'hidden sm:block px-3 py-1.5 mb-2 max-w-[210px]'
                  : 'hidden md:block px-5 py-3 mb-3 max-w-[290px]'
              }`}
            >
              <p
                className={`font-fredoka font-bold text-[#3B2A5C] leading-snug ${
                  isLowHeight ? 'text-xs' : 'text-base lg:text-lg'
                }`}
              >
                ¡Gracias por ayudarme a llevar vida y amor! 💖
              </p>
              <div
                className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: '8px solid transparent',
                  borderRight: '8px solid transparent',
                  borderTop: '9px solid #F6A6C9',
                }}
              />
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: '7px solid transparent',
                  borderRight: '7px solid transparent',
                  borderTop: '8px solid #ffffff',
                }}
              />
            </motion.div>

            {/* Gotita Generosa flotando libre sobre isla floral */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex items-center justify-center"
              style={{
                filter: 'drop-shadow(0 14px 26px rgba(217, 96, 154, 0.26))',
              }}
            >
              <img
                src={gotaGenerosaImg}
                alt="La Gotita Generosa"
                className={`w-auto object-contain pointer-events-none select-none ${
                  isLowHeight
                    ? 'h-[42dvh] max-h-[155px]'
                    : 'h-[15dvh] sm:h-[20dvh] md:h-[36dvh] lg:h-[42dvh] max-h-[300px]'
                }`}
              />
            </motion.div>

            {/* Isla floral suave */}
            <div
              className={`bg-gradient-to-t from-[#FEE8F3] to-[#FFF0F7] rounded-[50%] border border-white/80 shadow-xs pointer-events-none flex items-center justify-around px-5 -mt-1.5 z-0 ${
                isLowHeight
                  ? 'w-28 h-4'
                  : 'w-28 h-4 sm:w-40 sm:h-5 md:w-52 md:h-7 lg:w-64 lg:h-8'
              }`}
            >
              <span className="text-[10px] md:text-xs opacity-80">🌸</span>
              <span className="text-[10px] md:text-xs opacity-75">💖</span>
              <span className="text-[10px] md:text-xs opacity-80">🌸</span>
            </div>
          </motion.div>

          {/* ---------------------------------------------------- */}
          {/* COLUMNA DERECHA: Cartel de Honor, Autoría y 4 Logos   */}
          {/* ---------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.08, duration: 0.42, ease: 'easeOut' }}
            className={`min-w-0 flex flex-col justify-center ${
              isLowHeight ? 'w-[72%]' : 'w-full md:w-[64%] lg:w-[62%] max-w-2xl'
            }`}
          >
            {/* Tarjeta exterior con doble marco estilo cuento */}
            <div className="relative w-full rounded-[24px] sm:rounded-[32px] bg-[#FFFDF9]/95 backdrop-blur-xl p-1.5 sm:p-2.5 shadow-[0_20px_55px_-12px_rgba(107,79,168,0.2)] border-2 border-[#F6A6C9]">
              <div
                className={`relative rounded-[18px] sm:rounded-[24px] border-2 border-dashed border-[#F6A6C9]/45 flex flex-col items-center text-center ${
                  isLowHeight ? 'px-3.5 py-2.5 gap-1.5' : 'px-4 py-3.5 sm:px-7 sm:py-5 lg:py-6 gap-2.5 sm:gap-3.5'
                }`}
              >
                {/* Pines decorativos */}
                <span className="absolute top-2 left-2.5 w-2 h-2 rounded-full bg-[#F6A6C9] border border-white" />
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#F6A6C9] border border-white" />
                <span className="absolute bottom-2 left-2.5 w-2 h-2 rounded-full bg-[#F6A6C9] border border-white" />
                <span className="absolute bottom-2 right-2.5 w-2 h-2 rounded-full bg-[#F6A6C9] border border-white" />

                {/* Banderín superior */}
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFF3CC] border border-[#FFD36E] text-[#B87200] text-[10px] sm:text-xs font-black font-fredoka uppercase tracking-wider shadow-2xs">
                  <Sparkles size={12} className="text-[#E0A100]" />
                  <span>Créditos del Proyecto</span>
                </div>

                {/* Bloque de Autoría */}
                <div
                  className={`w-full rounded-2xl bg-gradient-to-br from-[#F3EDFC]/90 via-[#FFF8F3] to-[#FFE3F0]/80 border border-[#B79CE8]/40 shadow-inner flex flex-col items-center justify-center ${
                    isLowHeight ? 'px-3 py-1.5 gap-0.5' : 'px-4 py-3 sm:px-6 sm:py-4 gap-1'
                  }`}
                >
                  <div className="inline-flex items-center gap-1.5 text-[#6B4FA8] font-fredoka font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                    <GraduationCap size={14} className="text-[#6B4FA8]" />
                    <span>Elaboración propia</span>
                  </div>
                  <p
                    className={`font-fredoka font-black text-[#3B2A5C] ${
                      isLowHeight ? 'text-sm sm:text-base' : 'text-lg sm:text-2xl lg:text-[26px]'
                    }`}
                  >
                    Laura Eraso <span className="text-[#D9609A]">&amp;</span> Alejandra Estrada
                  </p>
                  <p
                    className={`font-nunito font-bold text-[#6E5C8A] max-w-lg leading-snug ${
                      isLowHeight ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm lg:text-[15px]'
                    }`}
                  >
                    Estudiantes VI semestre de Tecnología en Promoción de la Salud, Universidad de Nariño.
                  </p>
                </div>

                {/* Vitrina de los 4 Logos Institucionales */}
                <div className="w-full">
                  {!isLowHeight && (
                    <p className="text-[10px] sm:text-[11px] font-fredoka font-bold uppercase tracking-widest text-[#6E5C8A]/80 mb-1.5">
                      Con el respaldo institucional de
                    </p>
                  )}
                  <div
                    className={`w-full grid ${
                      isLowHeight ? 'grid-cols-4 gap-1.5' : 'grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5'
                    }`}
                  >
                    <div
                      className={`rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center ${
                        isLowHeight ? 'p-1.5 h-10' : 'p-2 sm:p-2.5 h-12 sm:h-14 lg:h-16'
                      }`}
                    >
                      <img
                        src={logoUniversidad}
                        alt="Universidad de Nariño"
                        title="Universidad de Nariño"
                        className="max-h-full max-w-full w-auto object-contain select-none"
                      />
                    </div>
                    <div
                      className={`rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center ${
                        isLowHeight ? 'p-1.5 h-10' : 'p-2 sm:p-2.5 h-12 sm:h-14 lg:h-16'
                      }`}
                    >
                      <img
                        src={logoHospital}
                        alt="Hospital Universitario Departamental de Nariño E.S.E."
                        title="Hospital Universitario Departamental de Nariño E.S.E."
                        className="max-h-full max-w-full w-auto object-contain select-none"
                      />
                    </div>
                    <div
                      className={`rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center ${
                        isLowHeight ? 'p-1.5 h-10' : 'p-2 sm:p-2.5 h-12 sm:h-14 lg:h-16'
                      }`}
                    >
                      <img
                        src={logoBancoLeche}
                        alt="Banco de Leche Humana - Nariño"
                        title="Banco de Leche Humana - Nariño"
                        className="max-h-full max-w-full w-auto object-contain select-none"
                      />
                    </div>
                    <div
                      className={`rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center ${
                        isLowHeight ? 'p-1.5 h-10' : 'p-2 sm:p-2.5 h-12 sm:h-14 lg:h-16'
                      }`}
                    >
                      <img
                        src={logoPromocionSalud}
                        alt="Promoción de la Salud"
                        title="Promoción de la Salud"
                        className="max-h-full max-w-full w-auto object-contain select-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Botones de navegación final */}
                <div className="w-full max-w-md flex items-center gap-2 sm:gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={onBackToMap}
                    className={`flex-1 rounded-full bg-gradient-to-r from-[#F6A6C9] via-[#D9609A] to-[#C04880] text-white font-fredoka font-black flex items-center justify-center gap-1.5 shadow-[0_6px_16px_-4px_rgba(217,96,154,0.45)] hover:brightness-105 active:scale-95 transition-all cursor-pointer ${
                      isLowHeight ? 'h-8 text-[11px] px-3' : 'h-10 sm:h-11 lg:h-12 text-xs sm:text-sm px-4'
                    }`}
                  >
                    <MapPin size={isLowHeight ? 13 : 17} />
                    <span>Volver al mapa</span>
                  </button>

                  <button
                    type="button"
                    onClick={onRequestRestart}
                    className={`flex-1 rounded-full border-2 border-[#B79CE8] bg-white text-[#6B4FA8] font-fredoka font-bold flex items-center justify-center gap-1.5 shadow-xs hover:bg-[#FFF3F8] active:scale-95 transition-all cursor-pointer ${
                      isLowHeight ? 'h-8 text-[11px] px-3' : 'h-10 sm:h-11 lg:h-12 text-xs sm:text-sm px-4'
                    }`}
                  >
                    <RotateCcw size={isLowHeight ? 13 : 16} />
                    <span>Repetir la ruta</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <div className="h-1 sm:h-2 shrink-0" />
    </motion.div>
  );
};
