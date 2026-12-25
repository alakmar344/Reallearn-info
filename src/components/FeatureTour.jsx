import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'

const GROUPS = [
  {
    id: 'personal',
    label: 'Personalized & Adaptive',
    items: [
      { icon: 'target', title: 'Custom Learner Goals', desc: 'Add learning goals and notes that help tailor lesson focus and examples.' },
      { icon: 'graduation-cap', title: '3 Grade Difficulty Tiers', desc: 'Calibrated for Class 6–8, Class 9–10, or College / Advanced (13+ audience).' },
      { icon: 'sliders', title: 'Fast vs Explain Mode', desc: 'Fast awards an Official Diploma (1 round + 1 quiz); Explain awards a Master\u2019s Degree (3 parts + 3 quizzes).' },
      { icon: 'shield', title: 'Zero Ads & Zero Trackers', desc: 'No analytics or ad cookies. Lesson history, preferences, and calibration stay in browser storage.' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages & Audio',
    items: [
      { icon: 'globe', title: '63 Global Languages', desc: 'Generated natively with RTL support for Urdu, Arabic, Hebrew, and Persian.' },
      { icon: 'mic', title: 'Browser Voice Input', desc: 'Ask questions aloud using your browser\u2019s SpeechRecognition API in your preferred language.' },
      { icon: 'headphones', title: 'On-Device Read-Aloud', desc: 'Listen locally via W3C Web Speech API — zero lesson text or audio sent to Microsoft or external providers.' },
      { icon: 'message', title: 'Culturally Natural Tone', desc: 'Native metaphors and phrasing instead of awkward post-hoc literal translations.' },
    ],
  },
  {
    id: 'retention',
    label: 'Retention & Calibration',
    items: [
      { icon: 'book-open', title: '3-Part Structured Spine', desc: 'Foundation \u2192 Mechanism \u2192 Real World roadmap, plus 31 public /topics guides.' },
      { icon: 'lock', title: 'Quiz-Gated Mastery', desc: '2-question checkpoints at 100% pass with smart retry (no quiz hints).' },
      { icon: 'refresh', title: 'Confidence Calibration', desc: 'Bet Guessing, Fairly sure, or Certain to catch Blind Spots & Lucky Guesses on-device.' },
      { icon: 'link', title: 'Honest Source Labels', desc: 'Live news labelled \u201cFrom today\u2019s news\u201d; AI-suggested links explicitly flagged to verify.' },
    ],
  },
  {
    id: 'gamification',
    label: 'Credentials & Habits',
    items: [
      { icon: 'trophy', title: 'Hall of Fame & Shame', desc: 'Master\u2019s & Diplomas across 5 faculties — plus unfinished lessons, blunders & roast score.' },
      { icon: 'zap', title: 'Streaks & Daily Goals', desc: 'Daily targets (1, 3, 5, or 8 parts), up to 2 streak freezes, and a 14-week heatmap.' },
      { icon: 'bar-chart', title: '7 Academic XP Titles', desc: 'Climb from Certified Clueless to Chancellor of B#$%*! as you pass quizzes.' },
      { icon: 'book', title: 'IG-Ready Certificates', desc: 'Editable name, Story 9:16 or Post 4:5, Porcelain or Sapphire PNG export.' },
    ],
  },
]

export default function FeatureTour() {
  const [active, setActive] = useState('personal')
  const group = GROUPS.find((g) => g.id === active) || GROUPS[0]

  return (
    <section id="features" className="py-20 relative z-10" aria-labelledby="features-heading">
      <div className="container">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="sticker tag-rotate">05 · Capabilities</span>
          <h2 id="features-heading" className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            Everything you need to master any subject.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            Designed from the ground up to make learning fast, intuitive, verifiable, and deeply enjoyable.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mb-8">
          <div
            role="tablist"
            aria-label="Capability categories"
            className="flex justify-center gap-2 flex-wrap"
          >
            {GROUPS.map((g) => {
              const isActive = active === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${g.id}`}
                  className="px-5 py-2.5 font-display font-extrabold uppercase text-[11px] sm:text-xs transition-all cursor-pointer"
                  style={{
                    letterSpacing: '0.06em',
                    borderRadius: 9,
                    background: isActive ? 'var(--lime)' : 'var(--bg-card)',
                    color: isActive ? '#131315' : 'var(--text-secondary)',
                    border: `1.5px solid ${isActive ? 'var(--line)' : 'var(--border-default)'}`,
                    boxShadow: isActive ? '3px 3px 0 var(--hard)' : 'none',
                    transform: isActive ? 'translate(-1px, -1px)' : 'none',
                  }}
                  onClick={() => setActive(g.id)}
                >
                  {g.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal key={group.id} delay={0.06}>
          <div
            id={`panel-${group.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${group.id}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {group.items.map((f) => (
              <div key={f.title} className="glass-card p-6">
                <span
                  className="grid place-items-center mb-4"
                  style={{ width: 40, height: 40, borderRadius: 9, background: '#131315', color: 'var(--lime)' }}
                >
                  <Icon name={f.icon} size={19} />
                </span>
                <h3 className="font-display text-[16.5px] font-extrabold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
