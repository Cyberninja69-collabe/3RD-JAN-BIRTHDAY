import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { BirthdayConfig, SceneId } from '../config/customization';
import { VideoBackground } from './VideoBackground';
import { AmbientHeartsOverlay } from './AmbientHeartsOverlay';
import { WinterSnowLayer } from './WinterSnowLayer';
import { PeekingCompanions } from './PeekingCompanions';
import { useBirthdayAudio } from './AudioController';
import type { SnowIntensity } from '../utils/winterLogic';
import { IntroScene } from './scenes/IntroScene';
import { ChoiceScene } from './scenes/ChoiceScene';
import { BirthdayWorldScene } from './scenes/BirthdayWorldScene';
import { MemoryMatchScene } from './scenes/MemoryMatchScene';
import { StickerCollectionScene } from './scenes/StickerCollectionScene';
import { LetterScene } from './scenes/LetterScene';
import { GiftRevealScene } from './scenes/GiftRevealScene';
import { CakeRevealScene } from './scenes/CakeRevealScene';
import { MilkPrankScene } from './scenes/MilkPrankScene';
import { FinalCelebrationScene } from './scenes/FinalCelebrationScene';
import { EndScene } from './scenes/EndScene';

interface SceneManagerProps {
  currentScene: SceneId;
  config: BirthdayConfig;
  visitedDestinations: SceneId[];
  hubUnlocked: boolean;
  bestMemoryMoves: number | null;
  memoryKeyUnlocked: boolean;
  snowIntensity: SnowIntensity;
  onRecordBestMemoryMoves: (moves: number) => void;
  onUnlockAllMemoryStickers: () => void;
  onResetMemoryKey: () => void;
  onNavigate: (scene: SceneId) => void;
  onTriggerConfetti: (variant: 'burst' | 'celebration' | 'wish') => void;
  onReplay: () => void;
}

export const SceneManager: React.FC<SceneManagerProps> = ({
  currentScene,
  config,
  visitedDestinations,
  hubUnlocked,
  bestMemoryMoves,
  memoryKeyUnlocked,
  snowIntensity,
  onRecordBestMemoryMoves,
  onUnlockAllMemoryStickers,
  onResetMemoryKey,
  onNavigate,
  onTriggerConfetti,
  onReplay,
}) => {
  const { pulseMagicLoading } = useBirthdayAudio();
  const [transitionKey, setTransitionKey] = useState(0);

  useEffect(() => {
    setTransitionKey((k) => {
      if (k > 0) {
        pulseMagicLoading(850);
      }
      return k + 1;
    });
  }, [currentScene, pulseMagicLoading]);

  const showAmbientVideoBg =
    currentScene === 'intro' ||
    currentScene === 'world' ||
    currentScene === 'finale';

  return (
    <>
      <VideoBackground
        src={config.media.backgroundVideo}
        active={showAmbientVideoBg}
        scrimOpacity={currentScene === 'intro' ? 'light' : 'medium'}
      />

      {!showAmbientVideoBg ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_15%,rgba(248,187,216,0.44),transparent_48%),radial-gradient(circle_at_85%_20%,rgba(224,196,248,0.4),transparent_45%),linear-gradient(180deg,#FFF5F8_0%,#FCECF4_100%)]"
        />
      ) : null}

      <AmbientHeartsOverlay />
      <WinterSnowLayer
        intensity={snowIntensity}
        allowTapBurst={currentScene !== 'finale'}
      />
      <PeekingCompanions config={config} currentScene={currentScene} />

      {/* Existing sparkle loading curtain between surprises */}
      {transitionKey > 1 ? (
        <div
          key={transitionKey}
          aria-hidden="true"
          className="animate-curtain-sweep pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-gradient-to-br from-[#FAD0E4]/45 via-[#FFF5F8]/35 to-[#E5D4F9]/45 backdrop-blur-[3px]"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#ECC9DC] bg-white/95 px-5 py-2.5 shadow-lg">
            <Sparkles className="h-4 w-4 text-[#D94F83]" />
            <span className="font-display text-sm font-semibold text-[#261F33]">
              Magic Loading...
            </span>
          </div>
        </div>
      ) : null}

      <main className="safe-pb relative z-10 flex-1">
        {currentScene === 'intro' ? (
          <IntroScene config={config} onStart={() => onNavigate('choice')} />
        ) : null}

        {currentScene === 'choice' ? (
          <ChoiceScene
            config={config}
            onAccept={() => onNavigate('letter')}
            onConfettiBurst={() => onTriggerConfetti('burst')}
          />
        ) : null}

        {currentScene === 'letter' ? (
          <LetterScene
            config={config}
            showHubLink={hubUnlocked}
            onBackToWorld={() => onNavigate('world')}
            onNextStop={() => onNavigate('memory')}
            onConfettiBurst={() => onTriggerConfetti('wish')}
          />
        ) : null}

        {currentScene === 'memory' ? (
          <MemoryMatchScene
            config={config}
            bestMoves={bestMemoryMoves}
            showHubLink={hubUnlocked}
            onRecordBestMoves={onRecordBestMemoryMoves}
            onUnlockAllMemoryStickers={onUnlockAllMemoryStickers}
            onResetMemoryKey={onResetMemoryKey}
            onBackToWorld={() => onNavigate('world')}
            onNextStop={() => onNavigate('stickers')}
            onConfettiBurst={() => onTriggerConfetti('celebration')}
          />
        ) : null}

        {currentScene === 'stickers' ? (
          <StickerCollectionScene
            config={config}
            keyUnlocked={memoryKeyUnlocked}
            showHubLink={hubUnlocked}
            onGoToMemory={() => onNavigate('memory')}
            onBackToWorld={() => onNavigate('world')}
            onNextStop={() => onNavigate('gift')}
          />
        ) : null}

        {currentScene === 'gift' ? (
          <GiftRevealScene
            config={config}
            showHubLink={hubUnlocked}
            onBackToWorld={() => onNavigate('world')}
            onNextStop={() => onNavigate('cake')}
            onConfettiBurst={() => onTriggerConfetti('celebration')}
          />
        ) : null}

        {currentScene === 'cake' ? (
          <CakeRevealScene
            config={config}
            showHubLink={hubUnlocked}
            onBackToWorld={() => onNavigate('world')}
            onFinishJourney={() => {
              onTriggerConfetti('burst');
              onNavigate('milk');
            }}
            onCelebrationBurst={() => onTriggerConfetti('celebration')}
            onWishBurst={() => onTriggerConfetti('wish')}
          />
        ) : null}

        {currentScene === 'milk' ? (
          <MilkPrankScene
            config={config}
            showHubLink={hubUnlocked}
            onBackToWorld={() => onNavigate('world')}
            onNextStop={() => {
              onTriggerConfetti('celebration');
              onNavigate('finale');
            }}
            onConfettiBurst={() => onTriggerConfetti('celebration')}
          />
        ) : null}

        {currentScene === 'finale' ? (
          <FinalCelebrationScene
            config={config}
            onReplay={onReplay}
            onReturnToWorld={() => onNavigate('world')}
            onGoToEnd={() => onNavigate('end')}
          />
        ) : null}

        {currentScene === 'end' ? (
          <EndScene
            config={config}
            onReplay={onReplay}
            onReturnToWorld={() => onNavigate('world')}
          />
        ) : null}

        {currentScene === 'world' ? (
          <BirthdayWorldScene
            config={config}
            visitedDestinations={visitedDestinations}
            onNavigate={onNavigate}
          />
        ) : null}
      </main>
    </>
  );
};
