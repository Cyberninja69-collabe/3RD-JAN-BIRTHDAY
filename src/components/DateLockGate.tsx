import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock, Sparkles, Unlock } from 'lucide-react';
import {
  DAY_OPTIONS,
  isCorrectUnlockDate,
  MONTH_OPTIONS,
  YEAR_OPTIONS,
} from '../utils/lockLogic';
import { useBirthdayAudio } from './AudioController';

interface DateLockGateProps {
  onUnlocked: () => void;
}

type GateStage = 'locked' | 'unlocking' | 'parting';

const CURTAIN_SPARKLES = [
  { left: '18%', top: '24%', delay: '0.1s', size: 16 },
  { left: '82%', top: '20%', delay: '0.28s', size: 18 },
  { left: '34%', top: '14%', delay: '0.42s', size: 14 },
  { left: '66%', top: '16%', delay: '0.18s', size: 15 },
  { left: '28%', top: '76%', delay: '0.35s', size: 14 },
  { left: '72%', top: '74%', delay: '0.22s', size: 16 },
  { left: '49%', top: '82%', delay: '0.5s', size: 15 },
  { left: '51%', top: '12%', delay: '0.3s', size: 18 },
];

export const DateLockGate: React.FC<DateLockGateProps> = ({ onUnlocked }) => {
  const { startMusicFromGesture, playSfx } = useBirthdayAudio();
  const [day, setDay] = useState<string>('');
  const [month, setMonth] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const [stage, setStage] = useState<GateStage>('locked');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [shakeKey, setShakeKey] = useState<number>(0);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerShake = (msg: string) => {
    playSfx('boop');
    setErrorMsg(msg);
    setShakeKey((k) => k + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stage !== 'locked') return;

    if (!day || !month || !year) {
      triggerShake('Pehle date, month aur year teeno select karo!');
      return;
    }

    if (!isCorrectUnlockDate(day, month, year)) {
      triggerShake('Hmm... woh date nahi hai! Ek baar phir yaad karo.');
      return;
    }

    // Correct date! Unlock with chime, music fade-in, and grand velvet curtain reveal
    setErrorMsg('');
    playSfx('chime');
    startMusicFromGesture();
    setStage('unlocking');

    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('whoosh');
        setStage('parting');
      }, 480)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        onUnlocked();
      }, 1880)
    );
  };

  const isParting = stage === 'parting';
  const isUnlocking = stage === 'unlocking' || isParting;

  return (
    <div
      data-testid="date-lock-gate"
      data-stage={stage}
      data-audio-control="true"
      aria-label="Surprise lock screen"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${
        isParting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Left Pleated Velvet Stage Curtain */}
      <div
        aria-hidden="true"
        data-testid="curtain-left"
        className={`velvet-curtain velvet-curtain-left absolute inset-y-0 left-0 w-[50.8%] ${
          isParting ? 'is-open' : ''
        }`}
      >
        <div className="velvet-gold-edge absolute inset-y-0 right-0 w-1.5 sm:w-2" />
        <div className="velvet-tieback-left absolute right-4 top-[54%] hidden flex-col items-center sm:flex">
          <span className="h-14 w-1 rounded-full bg-gradient-to-b from-[#FCE8B2] via-[#D9A347] to-[#9B6B1E]" />
          <span className="h-7 w-4 rounded-b-full bg-gradient-to-b from-[#F4D078] to-[#A67120] shadow-md" />
        </div>
      </div>

      {/* Right Pleated Velvet Stage Curtain */}
      <div
        aria-hidden="true"
        data-testid="curtain-right"
        className={`velvet-curtain velvet-curtain-right absolute inset-y-0 right-0 w-[50.8%] ${
          isParting ? 'is-open' : ''
        }`}
      >
        <div className="velvet-gold-edge absolute inset-y-0 left-0 w-1.5 sm:w-2" />
        <div className="velvet-tieback-right absolute left-4 top-[54%] hidden flex-col items-center sm:flex">
          <span className="h-14 w-1 rounded-full bg-gradient-to-b from-[#FCE8B2] via-[#D9A347] to-[#9B6B1E]" />
          <span className="h-7 w-4 rounded-b-full bg-gradient-to-b from-[#F4D078] to-[#A67120] shadow-md" />
        </div>
      </div>

      {/* Ornate Velvet Top Valance Swag */}
      <div
        aria-hidden="true"
        className={`velvet-valance pointer-events-none absolute inset-x-0 top-0 z-10 h-14 sm:h-20 ${
          isParting ? 'is-open' : ''
        }`}
      >
        <div className="h-full w-full bg-[linear-gradient(180deg,#3E0A21_0%,#6B1739_68%,#4C0E28_100%)] shadow-[0_14px_30px_rgba(24,4,14,0.58)]" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#8E5B16] via-[#FCE8B2] to-[#8E5B16] opacity-90" />
        <div
          className="absolute inset-x-0 -bottom-2 h-2.5 opacity-85"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #E8BD68 0px, #E8BD68 3px, transparent 3px, transparent 8px)',
          }}
        />
      </div>

      {/* Warm Golden Spotlight Glow as Curtains Unlock & Part */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[12] transition-opacity duration-700 ${
          stage === 'unlocking'
            ? 'opacity-90'
            : stage === 'parting'
              ? 'opacity-0'
              : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,228,176,0.42) 0%, rgba(217,79,131,0.14) 34%, transparent 66%)',
        }}
      />

      {/* Ambient Floating Golden Sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[14]">
        {CURTAIN_SPARKLES.map((sp, i) => (
          <Sparkles
            key={i}
            style={{
              left: sp.left,
              top: sp.top,
              animationDelay: sp.delay,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
            }}
            className={`animate-sparkle-twinkle absolute text-[#F7D794] drop-shadow-[0_0_8px_rgba(247,215,148,0.8)] transition-opacity duration-700 ${
              isParting ? 'opacity-0' : 'opacity-80'
            }`}
          />
        ))}
      </div>

      {/* Center Keepsake Date Lock Card */}
      <div
        key={shakeKey}
        className={`relative z-20 mx-4 w-full max-w-[356px] transition-all duration-500 ease-out sm:max-w-[404px] ${
          shakeKey > 0 && stage === 'locked' ? 'animate-book-locked-shake' : ''
        } ${
          isUnlocking
            ? 'pointer-events-none scale-105 opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-[2rem] border-2 border-[#DFB672] bg-gradient-to-b from-[#FFFDF9]/96 via-[#FFF6F9]/95 to-[#FBF0E6]/96 px-6 py-7 text-center shadow-[0_32px_70px_-14px_rgba(18,3,12,0.72),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:px-8 sm:py-8"
        >
          {/* Decorative top hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#8E244C] via-[#E8BC6B] to-[#8E244C]"
          />

          {/* Ornate Gold Lock Emblem */}
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E6C077] bg-gradient-to-br from-[#FFF4D6] via-[#F9DBE7] to-[#E6B3C7] shadow-[0_12px_26px_-10px_rgba(142,36,76,0.45),inset_0_2px_4px_rgba(255,255,255,0.85)]">
            {isUnlocking ? (
              <Unlock className="h-7 w-7 text-[#8E244C] transition-transform duration-300 scale-110" />
            ) : (
              <Lock className="h-7 w-7 text-[#8E244C]" />
            )}
          </div>

          {/* Strictly spoiler-free heading */}
          <h1 className="font-display text-[1.65rem] font-semibold leading-tight tracking-tight text-[#3A1B2A] sm:text-[1.9rem]">
            Ready for your surprise?
          </h1>
          <p className="mt-1.5 text-[13px] font-medium text-[#7A5264] sm:text-sm">
            Select a special date to unlock
          </p>

          {/* Separate Date / Month / Year Selectors */}
          <div className="mt-6 grid grid-cols-[0.82fr_1.38fr_0.96fr] gap-2 text-left">
            <label className="block">
              <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9E2B57]">
                Date
              </span>
              <div className="relative">
                <select
                  aria-label="Select date"
                  data-testid="lock-day-select"
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="h-12 w-full appearance-none rounded-xl border border-[#DFB98A] bg-white/95 pl-3 pr-7 text-sm font-semibold text-[#3A1B2A] shadow-xs outline-none transition-colors focus:border-[#B82E63] focus:ring-2 focus:ring-[#D94F83]/20"
                >
                  <option value="">DD</option>
                  {DAY_OPTIONS.map((d) => (
                    <option key={d} value={String(d)}>
                      {String(d).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E2B57]" />
              </div>
            </label>

            <label className="block">
              <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9E2B57]">
                Month
              </span>
              <div className="relative">
                <select
                  aria-label="Select month"
                  data-testid="lock-month-select"
                  value={month}
                  onChange={(e) => {
                    setMonth(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="h-12 w-full appearance-none rounded-xl border border-[#DFB98A] bg-white/95 pl-2.5 pr-6 text-sm font-semibold text-[#3A1B2A] shadow-xs outline-none transition-colors focus:border-[#B82E63] focus:ring-2 focus:ring-[#D94F83]/20"
                >
                  <option value="">MM</option>
                  {MONTH_OPTIONS.map((m) => (
                    <option key={m.value} value={String(m.value)}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E2B57]" />
              </div>
            </label>

            <label className="block">
              <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9E2B57]">
                Year
              </span>
              <div className="relative">
                <select
                  aria-label="Select year"
                  data-testid="lock-year-select"
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="h-12 w-full appearance-none rounded-xl border border-[#DFB98A] bg-white/95 pl-2.5 pr-6 text-sm font-semibold text-[#3A1B2A] shadow-xs outline-none transition-colors focus:border-[#B82E63] focus:ring-2 focus:ring-[#D94F83]/20"
                >
                  <option value="">YYYY</option>
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E2B57]" />
              </div>
            </label>
          </div>

          {/* Validation message */}
          <div className="mt-3 min-h-[20px]">
            {errorMsg ? (
              <p
                role="alert"
                data-testid="lock-error-msg"
                className="text-xs font-semibold text-[#B82E63]"
              >
                {errorMsg}
              </p>
            ) : null}
          </div>

          {/* Enter Button */}
          <button
            type="submit"
            data-testid="lock-enter-btn"
            className="btn-3d-primary mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide text-white"
          >
            <span>Enter</span>
            <Sparkles className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
