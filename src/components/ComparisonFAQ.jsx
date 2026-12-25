import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'

const AUDIENCES = [
  {
    icon: 'graduation-cap',
    title: 'Students & Exam Prep',
    desc: 'Master tricky STEM and humanities concepts without cramming. Build rock-solid intuition that lasts through exams.',
    tag: 'Grade 6 to College',
  },
  {
    icon: 'sparkles',
    title: 'Curious Lifelong Learners',
    desc: 'Explore quantum computing, astronomy, philosophy, or global economics in 5-minute structured bites with zero fluff.',
    tag: 'Daily Curiosity',
  },
  {
    icon: 'zap',
    title: 'Working Professionals',
    desc: 'Quickly upskill into new technical domains, AI trends, and business mechanisms with clear cause-and-effect breakdowns.',
    tag: 'Career Upskilling',
  },
  {
    icon: 'globe',
    title: 'Multilingual Learners',
    desc: 'Learn high-level concepts naturally in any of 63 global languages with culturally aware, native-quality lessons.',
    tag: '63 Global Languages',
  },
]

const COMPARISONS = [
  {
    feature: 'Learning Roadmap',
    reallearn: 'Fast (1 round \u2192 Diploma) or Explain (3 parts \u2192 Master\u2019s)',
    chatbot: 'Single unstructured wall of text',
    search: 'Dozens of scattered links & blog posts',
  },
  {
    feature: 'Memory & Calibration',
    reallearn: '100% Quiz Gate + Confidence Calibration (Blind Spots & Lucky Guesses)',
    chatbot: 'Zero testing (passive reading)',
    search: 'None (skimming through web pages)',
  },
  {
    feature: 'Native Multilingual',
    reallearn: '63 Global Languages natively generated (incl. RTL)',
    chatbot: 'Often English-biased or awkward literal translation',
    search: 'Hit-or-miss language availability',
  },
  {
    feature: 'Sources & Grounding',
    reallearn: 'Live news (\u201cFrom today\u2019s news\u201d) + AI links flagged honestly',
    chatbot: 'Often blurs training memory and citations',
    search: 'Cluttered with SEO articles and sponsored ads',
  },
  {
    feature: 'Credentials & Habits',
    reallearn: 'Hall of Fame & Shame, 7 XP titles, streaks & IG PNG certificates',
    chatbot: 'No progress tracking or habit building',
    search: 'No learning progression',
  },
  {
    feature: 'Privacy & Distractions',
    reallearn: 'Ad-free, tracker-free; history & calibration in browser storage',
    chatbot: 'Often stores chats and uses tracking analytics',
    search: 'Heavy user tracking and banner ads',
  },
]

const FAQS = [
  {
    q: 'Is RealLearn AI free and private?',
    a: 'Yes. RealLearn AI is 100% free, ad-free, and has zero analytics or tracking pixels. Your lesson history, preferences, and calibration ledger stay in browser storage. Generating lessons requires a free Google sign-in via the Admissions Desk (ages 13+, with parental acknowledgment for 13\u201317); the public /topics Knowledge Hub needs no login.',
  },
  {
    q: 'What is the difference between Fast Mode and Explain Mode?',
    a: 'Fast Mode delivers 1 direct round + 1 two-question quiz and awards an Official Diploma. Explain Mode builds a 3-part lesson (Foundation \u2192 Mechanism \u2192 Real World) with 3 two-question quizzes and awards a Master\u2019s Degree.',
  },
  {
    q: 'How do Confidence Calibration and the Hall of Fame & Shame work?',
    a: 'Before locking in every quiz answer, you bet Guessing (~30%), Fairly sure (~70%), or Certain (~95%). RealLearn tracks your 0\u2013100 know-what-you-know score on-device, flagging Blind Spots (certain & wrong) and Lucky Guesses (guess & right). Your Hall of Fame groups degrees across 5 faculties; your Hall of Shame roasts unfinished lessons, blunders, wrong attempts, and broken streaks (the legacy 56-badge grid was retired).',
  },
  {
    q: 'Which languages are supported?',
    a: 'RealLearn supports 63 global languages generated natively (never machine-translated), including RTL layout for Urdu, Arabic, Hebrew, and Persian.',
  },
  {
    q: 'Can I listen to lessons or speak my questions?',
    a: 'Yes. Voice input uses your browser\u2019s built-in SpeechRecognition API (or its vendor speech service), while read-aloud runs on-device via W3C Web Speech API speechSynthesis \u2014 sending zero lesson text or audio to Microsoft or external voice providers.',
  },
  {
    q: 'Are lesson sources verified?',
    a: 'Sources are labelled honestly: live-news links attached by the server via Serper API are marked \u201cFrom today\u2019s news\u201d, while model-written links are marked \u201cFurther reading (AI-suggested, check before you rely on it)\u201d. AI-generated content can still be wrong \u2014 verify important facts.',
  },
]

export default function ComparisonFAQ() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="compare" className="py-20 relative z-10" aria-labelledby="compare-heading">
      <div className="container">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="sticker">06 · Who It&rsquo;s For</span>
          <h2 id="compare-heading" className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            Built for anyone hungry to learn.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            Whether you&rsquo;re preparing for an exam or just curious about how the universe works.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <article className="glass-card p-6 h-full" aria-label={a.title}>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="grid place-items-center"
                    style={{ width: 40, height: 40, borderRadius: 9, background: '#131315', color: 'var(--lime)' }}
                  >
                    <Icon name={a.icon} size={19} />
                  </span>
                  <span className="chip text-[10.5px] font-mono">
                    {a.tag}
                  </span>
                </div>
                <h3 className="font-display text-[19px] font-extrabold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {a.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {a.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="sticker tag-rotate-r">07 · The Difference</span>
          <h2 className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            How RealLearn compares.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            Why a structured teaching system beats generic chatbots and endless search results.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mb-20 overflow-x-auto">
          <div
            className="glass-card min-w-[680px] overflow-hidden"
            style={{ boxShadow: '6px 6px 0 var(--hard)' }}
          >
            <div
              className="grid grid-cols-[1.2fr_1.5fr_1.3fr_1.3fr] text-xs uppercase font-mono font-bold py-4 px-6"
              style={{ background: 'var(--lime)', borderBottom: '1.5px solid var(--line)', color: '#131315', letterSpacing: '0.06em' }}
            >
              <div>Dimension</div>
              <div>✳ RealLearn AI</div>
              <div style={{ opacity: 0.7 }}>Generic Chatbots</div>
              <div style={{ opacity: 0.7 }}>Search Engines</div>
            </div>

            {COMPARISONS.map((row, idx) => (
              <div
                key={row.feature}
                className="grid grid-cols-[1.2fr_1.5fr_1.3fr_1.3fr] text-xs sm:text-sm items-center py-4 px-6"
                style={{
                  borderBottom: idx === COMPARISONS.length - 1 ? 'none' : '1px solid var(--border-subtle)',
                  background: idx % 2 === 0 ? 'transparent' : 'var(--bg-card-hover)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {row.feature}
                </div>
                <div className="font-semibold flex items-center gap-2 pr-4" style={{ color: 'var(--text-primary)' }}>
                  <span
                    aria-hidden="true"
                    className="grid place-items-center flex-none"
                    style={{ width: 20, height: 20, borderRadius: 999, background: 'var(--lime)', border: '1.5px solid var(--line)' }}
                  >
                    <Icon name="check" size={11} strokeWidth={3} />
                  </span>
                  <span>{row.reallearn}</span>
                </div>
                <div className="text-xs pr-4" style={{ color: 'var(--text-secondary)' }}>
                  {row.chatbot}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {row.search}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="sticker">08 · Questions & Answers</span>
          <h2 className="font-display mt-5 mb-4" style={{ color: 'var(--text-primary)' }}>
            Frequently asked questions.
          </h2>
          <p className="text-[17px]" style={{ color: 'var(--text-secondary)' }}>
            Everything you need to know about getting started with RealLearn AI.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="glass-card overflow-hidden transition-all"
                  style={{ boxShadow: isOpen ? '5px 5px 0 var(--hard)' : '3px 3px 0 var(--hard)' }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="accordion-header"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-button-${idx}`}
                  >
                    <span>{faq.q}</span>
                    <span
                      className="grid place-items-center flex-none transition-transform"
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 999,
                        background: isOpen ? 'var(--lime)' : 'var(--bg-2)',
                        color: '#131315',
                        border: '1.5px solid var(--line)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    >
                      <Icon name="chevron-down" size={15} strokeWidth={2.4} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="accordion-body" id={`faq-panel-${idx}`} role="region" aria-labelledby={`faq-button-${idx}`}>
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
