import React, { useState } from 'react';
import { ImagePlus, RotateCcw, Trash2, X } from 'lucide-react';
import type { BirthdayConfig } from '../config/customization';
import { DEFAULT_BIRTHDAY_CONFIG } from '../config/customization';
import { ALL_STICKERS } from '../config/stickers';
import { SoundtrackPreviewPanel } from './SoundtrackPreviewPanel';

interface CustomizeDrawerProps {
  open: boolean;
  config: BirthdayConfig;
  onSave: (next: BirthdayConfig) => void;
  onClose: () => void;
}

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  open,
  config,
  onSave,
  onClose,
}) => {
  const [draft, setDraft] = useState<BirthdayConfig>(config);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    const resetConfig: BirthdayConfig = {
      ...DEFAULT_BIRTHDAY_CONFIG,
      memories: config.memories,
    };
    setDraft(resetConfig);
    onSave(resetConfig);
  };

  const handleStickerFileChange = (stickerId: string, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setDraft((prev) => ({
        ...prev,
        customStickerImages: {
          ...prev.customStickerImages,
          [stickerId]: result,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize birthday experience"
      className="fixed inset-0 z-50 flex justify-end bg-[#1D1728]/45 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE6F2] px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#261F33]">
              Personalize Experience
            </h2>
            <p className="text-xs text-[#6E6482]">
              Use {'{{name}}'} anywhere to insert the recipient&apos;s name
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization panel"
            className="rounded-full p-2 text-[#5D5370] hover:bg-[#F3EFFB] hover:text-[#261F33]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <SoundtrackPreviewPanel />

          <div>
            <label htmlFor="cfg-recipient" className="block text-sm font-medium text-[#261F33]">
              Recipient Name
            </label>
            <input
              id="cfg-recipient"
              type="text"
              value={draft.recipientName}
              onChange={(e) => setDraft({ ...draft, recipientName: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2.5 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-sender" className="block text-sm font-medium text-[#261F33]">
              From / Signature
            </label>
            <input
              id="cfg-sender"
              type="text"
              value={draft.senderName}
              onChange={(e) => setDraft({ ...draft, senderName: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2.5 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-letter" className="block text-sm font-medium text-[#261F33]">
              Special Letter (separate paragraphs with a blank line)
            </label>
            <textarea
              id="cfg-letter"
              rows={5}
              value={draft.letter.paragraphs.join('\n\n')}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  letter: {
                    ...draft.letter,
                    paragraphs: e.target.value
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-ps" className="block text-sm font-medium text-[#261F33]">
              Secret Flip P.S. Note
            </label>
            <textarea
              id="cfg-ps"
              rows={2}
              value={draft.letter.psSecret}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  letter: { ...draft.letter, psSecret: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-gift-title" className="block text-sm font-medium text-[#261F33]">
              Mystery Gift Reveal Title
            </label>
            <input
              id="cfg-gift-title"
              type="text"
              value={draft.gift.revealTitle}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  gift: { ...draft.gift, revealTitle: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2.5 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-gift-msg" className="block text-sm font-medium text-[#261F33]">
              Mystery Gift Reveal Message
            </label>
            <textarea
              id="cfg-gift-msg"
              rows={3}
              value={draft.gift.revealMessage}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  gift: { ...draft.gift, revealMessage: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-finale-msg" className="block text-sm font-medium text-[#261F33]">
              Final Celebration Message
            </label>
            <textarea
              id="cfg-finale-msg"
              rows={3}
              value={draft.finale.message}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  finale: { ...draft.finale, message: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#DFD4EB] bg-white px-3.5 py-2 text-sm text-[#261F33] focus:border-[#7C5CBF] focus:outline-none"
            />
          </div>

          <div className="border-t border-[#EFE6F2] pt-4">
            <p className="text-sm font-semibold text-[#261F33]">
              3D Memory Book Pages ({draft.memoryBook.length} editable drafts)
            </p>
            <p className="mt-0.5 text-xs text-[#6E6482]">
              Leave date blank if unspecified. Upload an optional photo for any page.
            </p>
            <div className="mt-3 space-y-3">
              {draft.memoryBook.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="space-y-2 rounded-2xl border border-[#EFE6F2] bg-[#FFF8FB]/70 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#D94F83]">
                      Page {idx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <label
                        className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-lg bg-[#FDF2F6] px-2.5 text-[11px] font-semibold text-[#D94F83] hover:bg-[#FCE1EC]"
                        aria-label={`Upload photo for memory page ${idx + 1}`}
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>{entry.photoUrl ? 'Change' : 'Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              const result = typeof reader.result === 'string' ? reader.result : '';
                              if (!result) return;
                              setDraft((prev) => ({
                                ...prev,
                                memoryBook: prev.memoryBook.map((m) =>
                                  m.id === entry.id ? { ...m, photoUrl: result } : m
                                ),
                              }));
                            };
                            reader.readAsDataURL(file);
                          }}
                        />
                      </label>
                      {entry.photoUrl ? (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              memoryBook: prev.memoryBook.map((m) =>
                                m.id === entry.id ? { ...m, photoUrl: '' } : m
                              ),
                            }))
                          }
                          aria-label={`Remove photo for memory page ${idx + 1}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#5D5370] hover:text-[#D94F83]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={entry.date}
                    placeholder="Date (optional — leave blank if unknown)"
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        memoryBook: prev.memoryBook.map((m) =>
                          m.id === entry.id ? { ...m, date: e.target.value } : m
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#DFD4EB] bg-white px-2.5 py-1.5 text-xs text-[#261F33] focus:border-[#D94F83] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={entry.heading}
                    placeholder="Short heading"
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        memoryBook: prev.memoryBook.map((m) =>
                          m.id === entry.id ? { ...m, heading: e.target.value } : m
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#DFD4EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#261F33] focus:border-[#D94F83] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={entry.note}
                    placeholder="Personal note..."
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        memoryBook: prev.memoryBook.map((m) =>
                          m.id === entry.id ? { ...m, note: e.target.value } : m
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#DFD4EB] bg-white px-2.5 py-1.5 text-xs text-[#261F33] focus:border-[#D94F83] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EFE6F2] pt-4">
            <p className="text-sm font-medium text-[#261F33]">
              Memory Match Card Images
            </p>
            <p className="mt-0.5 text-xs text-[#6E6482]">
              Replace any Memory Match card icon with your own photo anytime.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {ALL_STICKERS.slice(0, 8).map((s) => {
                const customImg = draft.customStickerImages?.[s.id];
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#EFE6F2] bg-white px-2.5 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#261F33]">
                        {s.shortCode}. {s.name}
                      </p>
                      <p className="text-[10px] text-[#6E6482]">
                        {customImg ? 'Custom photo set' : 'Default art'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <label
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#FDF2F6] text-[#D94F83] hover:bg-[#FCE1EC]"
                        aria-label={`Upload image for ${s.name}`}
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleStickerFileChange(
                              s.id,
                              e.target.files?.[0] ?? null
                            )
                          }
                        />
                      </label>
                      {customImg ? (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => {
                              const next = { ...prev.customStickerImages };
                              delete next[s.id];
                              return { ...prev, customStickerImages: next };
                            })
                          }
                          aria-label={`Remove custom image for ${s.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F2FA] text-[#5D5370] hover:text-[#D94F83]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#EFE6F2] pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#5D5370] hover:text-[#261F33]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="min-h-11 whitespace-nowrap rounded-full bg-[#D94F83] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C73F74]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
