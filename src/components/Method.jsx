import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'

const PILLARS = [
  {
    id: 'spine',
    num: '01',
    icon: 'book-open',
    title: 'Two Modes, Two Credentials',
    tagline: 'Official Diplomas & Master\u2019s Degrees',
    desc: 'Pick Fast Mode (1 short round + 1 quiz) for an Official Diploma, or Explain Mode (Foundation \u2192 Mechanism \u2192 Real World + 3 quizzes) for a Master\u2019s Degree from B#$%*! University.',
    metrics: [
      { label: 'Explain Mode', val: '3 Parts' },
      { label: 'Fast Mode', val: '1 Round' },
    ],
    features: [
      'Part 1 (Foundation): Clear analogies anyone can grasp before any jargon',
      'Part 2 (Mechanism): Step-by-step cause-and-effect plus a common myth disarmed',
      'Part 3 (Real World): Contemporary applications grounded in live news',
    ],
  },
  {
    id: 'active-recall',
    num: '02',
    icon: 'target',
    title: 'Quiz Gates & Confidence Calibration',
    tagline: 'Know What You Actually Know',
    desc: 'Two-question checkpoints gate every part at 100%. Before locking in each answer, bet Guessing (~30%), Fairly sure (~70%), or Certain (~95%) to spot Blind Spots and Lucky Guesses on-device.',
    metrics: [
      { label: 'Comprehension Gate', val: '100% Pass' },
      { label: 'Calibration Score', val: '0–100' },
    ],
    features: [
      'Direct explanations after wrong answers (no quiz hints)',
      'Smart retry: re-queues and reshuffles only the questions you missed',
      'First-encounter calibration ledger stored on-device (capped at 600)',
    ],
  },
  {
    id: 'multilingual-adaptive',
    num: '03',
    icon: 'globe',
    title: '63 Global Languages & Adaptive Levels',
    tagline: 'Your Language, Your Level',
    desc: 'Learn science, tech, economics, or history natively in 63 global languages (never machine-translated), including RTL layout for Urdu, Arabic, Hebrew, and Persian.',
    metrics: [
      { label: 'Supported Languages', val: '63 Global' },
      { label: 'Difficulty Tiers', val: '3 Levels' },
    ],
    features: [
      'Class 6\u20138: Intuitive analogies & everyday examples',
      'Class 9\u201310: Deeper mechanisms, equations, and structured links',
      'College / Advanced: Rigorous nuance, edge cases, and real-world depth',
    ],
  },
  {
    id: 'live-gamification',
    num: '04',
    icon: 'trophy',
    title: 'Hall of Fame, Shame & IG Certificates',
    tagline: 'Earned Degrees & Honest Receipts',
    desc: 'Live news links are labelled \u201cFrom today\u2019s news\u201d while model links are flagged as AI-suggested. Track earned degrees in your Hall of Fame, unfinished lessons & confident blunders in your Hall of Shame, and export Instagram-ready PNG certificates.',
    metrics: [
      { label: 'Faculties', val: '5 Tracks' },
      { label: 'XP Titles', val: '7 Ranks' },
    ],
    features: [
      'Climb from Certified Clueless to Chancellor of B#$%*! with daily streaks & up to 2 freezes',
      'Export Story 9:16 or Post 4:5 PNG certificates in Porcelain or Sapphire',
      'Browser SpeechRecognition input and on-device Web Speech read-aloud',
    ],
  },
]

export default function Method() {
  const [active, setActive] = useState('spine')
  const current = PILLARS.find((p) => p.id === active) || PILLARS[0]

  return (
    <section id="method" className="py-20 relative z-10" aria-labelledby="method-heading">
      <div className="container relative">
        <span className="deco-plus" aria-hidden="true" style={{ top: 10, left: '4%' }}>+</span>
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <span className="sticker">02 · The Method</span>
          <h2 id="method-heading" className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            Four pillars of the RealLearn method.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            Engineered around cognitive science and active recall so you don’t just memorize — you truly understand.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-6 items-stretch">
            {/* Pillar Selector */}
            <div className="flex flex-col gap-3" role="tablist" aria-label="Method pillars">
              {PILLARS.map((p) => {
                const isActive = active === p.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(p.id)}
                    className="p-5 text-left transition-all flex items-start gap-4 cursor-pointer"
                    style={{
                      background: isActive ? 'var(--bg-card)' : 'transparent',
                      border: `1.5px solid ${isActive ? 'var(--line)' : 'var(--border-default)'}`,
                      borderRadius: 12,
                      boxShadow: isActive ? '4px 4px 0 var(--hard)' : 'none',
                      transform: isActive ? 'translate(-2px, -2px)' : 'none',
                    }}
                  >
                    <span
                      className="grid place-items-center flex-none"
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 9,
                        background: isActive ? '#131315' : 'var(--bg-3)',
                        color: isActive ? 'var(--lime)' : 'var(--text-secondary)',
                        border: '1.5px solid var(--line)',
                      }}
                    >
                      <Icon name={p.icon} size={18} />
                    </span>
                    <span>
                      <span className="block font-display text-[16px] font-extrabold" style={{ color: 'var(--text-primary)' }}>
                        {p.title}
                      </span>
                      <span className="block text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                        {p.tagline}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Selected Pillar Detail */}
            <div
              className="glass-card p-6 sm:p-9 flex flex-col justify-between"
              role="tabpanel"
              style={{ boxShadow: '6px 6px 0 var(--hard)' }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold uppercase" style={{ letterSpacing: '0.1em', color: 'var(--text-accent-strong)' }}>
                    Pillar {current.num} of 04
                  </span>
                  <span className="chip text-[11px] font-mono">
                    {current.tagline}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-[28px] font-extrabold mb-3" style={{ color: 'var(--text-primary)' }}>
                  {current.title}
                </h3>
                <p className="text-[15px] leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                  {current.desc}
                </p>

                <div className="flex flex-col gap-2.5 mb-8">
                  {current.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      <span
                        className="grid place-items-center flex-none"
                        style={{ width: 22, height: 22, borderRadius: 999, background: 'var(--lime)', border: '1.5px solid var(--line)' }}
                      >
                        <Icon name="check" size={12} strokeWidth={2.6} />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6" style={{ borderTop: '1.5px solid var(--line)' }}>
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4"
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1.5px solid var(--line)',
                      borderRadius: 10,
                      boxShadow: '3px 3px 0 var(--hard)',
                    }}
                  >
                    <div className="font-display text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
                      {m.val}
                    </div>
                    <div className="text-[11px] font-mono uppercase mt-1" style={{ letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
