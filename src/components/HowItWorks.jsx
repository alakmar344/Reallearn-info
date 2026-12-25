import Reveal from './Reveal'
import Icon from './Icon'

const STEPS = [
  {
    icon: 'message',
    title: 'Enroll at the Admissions Desk',
    desc: 'Complete the 13+ age check, legal consent, and free Google sign-in (or browse /topics guides without logging in).',
  },
  {
    icon: 'sliders',
    title: 'Pick Mode, Level & Language',
    desc: 'Type or speak your question, pick Fast (Official Diploma) or Explain (Master\u2019s Degree), 63 languages, and 3 difficulty levels.',
  },
  {
    icon: 'book-open',
    title: 'Part 1: Build Intuition',
    desc: 'Read a clear foundation with everyday analogies, a gentle reading timer, and on-device Listen read-aloud.',
  },
  {
    icon: 'lock',
    title: 'Bet & Pass Checkpoint Quizzes',
    desc: 'Bet Guessing, Fairly sure, or Certain on each answer, then score 100% on 2-question quizzes to unlock the next part.',
  },
  {
    icon: 'newspaper',
    title: 'Part 3: Real-World Context',
    desc: 'See live news labelled \u201cFrom today\u2019s news\u201d alongside AI-suggested reading flagged for verification.',
  },
  {
    icon: 'trophy',
    title: 'Graduate & Share Certificates',
    desc: 'Track earned degrees in Hall of Fame, roasts in Hall of Shame, 7 XP titles, streaks (up to 2 freezes), and IG-ready PNG exports.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 relative z-10" aria-labelledby="how-heading">
      <div className="container relative">
        <span className="deco-dots" aria-hidden="true" style={{ width: 90, height: 70, top: 30, left: 0 }} />
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <span className="sticker tag-rotate-r">03 · How It Works</span>
          <h2 id="how-heading" className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            A six-step journey to mastery.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            From initial curiosity to lasting conceptual mastery in under five minutes.
          </p>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 list-none m-0 p-0">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <li className="glass-card p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="grid place-items-center"
                    style={{ width: 40, height: 40, borderRadius: 9, background: '#131315', color: 'var(--lime)' }}
                  >
                    <Icon name={s.icon} size={19} />
                  </span>
                  <span
                    className="font-display font-black leading-none"
                    aria-hidden="true"
                    style={{ fontSize: 44, color: 'transparent', WebkitTextStroke: '1.5px var(--border-default)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-[19px] font-extrabold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {s.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
