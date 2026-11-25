
import { useEffect, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useTransform,
  animate,
} from 'motion/react'

import {
  FileText,
  Sparkles,
  ScanLine,
  CheckCircle2,
  CircleAlert,
  Target,
  ChartNoAxesColumnIncreasing,
  Pause,
  Play,
  RotateCcw,
  LoaderCircle,
} from 'lucide-react'


const stages = [
  {
    name: 'Scan',
    status: 'Scanning sample resume...',
    duration: 3000,
  },
  {
    name: 'Extract',
    status: 'Extracting technical skills...',
    duration: 3000,
  },
  {
    name: 'Match',
    status: 'Comparing job requirements...',
    duration: 3000,
  },
  {
    name: 'Result',
    status: 'Sample analysis complete',
    duration: 6000,
  },
]

const skills = ['Java', 'SQL', 'REST API']


function AnimatedScore({ paused, reduceMotion }) {
  const count = useMotionValue(reduceMotion ? 80 : 0)

  const rounded = useTransform(
    count,
    (value) => `${Math.round(value)}%`
  )

  useEffect(() => {
    if (reduceMotion) {
      count.set(80)
      return
    }

    if (paused) return

    const controls = animate(count, 80, {
      duration: 1.8,
      ease: 'easeOut',
    })

    return () => controls.stop()
  }, [count, paused, reduceMotion])

  return (
    <div className="relative h-28 w-28 shrink-0">

      <svg
        viewBox="0 0 120 120"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#ede9fe"
          strokeWidth="9"
        />

        <motion.circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="251.33 314.16"
          initial={false}
          animate={{
            pathLength: 0.8,
          }}
          transition={{
            duration: reduceMotion || paused ? 0 : 1.8,
            ease: 'easeOut',
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">

        <motion.span className="text-3xl font-bold text-slate-900">
          {rounded}
        </motion.span>

        <span className="text-[11px] font-medium text-slate-500">
          Skill Match
        </span>

      </div>
    </div>
  )
}


function ResumeAnalysisDemo() {
  const reduceMotion = useReducedMotion()

  const [stage, setStage] = useState(0)
  const [paused, setPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  const currentStage = reduceMotion ? 3 : stage

  useEffect(() => {
    if (paused || reduceMotion) return

    const timer = window.setTimeout(() => {
      setStage((previous) => (previous + 1) % stages.length)
    }, stages[stage].duration)

    return () => window.clearTimeout(timer)
  }, [stage, paused, reduceMotion, replayKey])


  function replayDemo() {
    setStage(0)
    setPaused(false)
    setReplayKey((previous) => previous + 1)
  }


  return (
    <div className="relative mx-auto w-full max-w-lg">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          absolute inset-4 rotate-3
          rounded-3xl bg-linear-to-br
          from-violet-200 to-indigo-200
          opacity-60
        "
      />

      <motion.div
        animate={
          reduceMotion || paused
            ? { y: 0 }
            : { y: [0, -5, 0] }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion || paused ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="
          relative rounded-3xl border border-white
          bg-white/70 p-3 shadow-xl
          shadow-violet-200/40 sm:p-4
        "
      >

        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">

          {/* Header */}
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <FileText size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-slate-900">
                Resume Intelligence
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Automated sample demonstration
              </p>
            </div>

            <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-600">
              DEMO
            </span>

          </div>


          {/* Stage Indicators */}
          <div className="mt-5 grid grid-cols-4 gap-2">

            {stages.map((item, index) => (
              <div key={item.name}>

                <div
                  className={`
                    h-1 rounded-full transition-colors
                    ${
                      index <= currentStage
                        ? 'bg-violet-500'
                        : 'bg-slate-100'
                    }
                  `}
                />

                <p
                  className={`
                    mt-2 text-[10px] font-medium
                    ${
                      index === currentStage
                        ? 'text-violet-700'
                        : 'text-slate-400'
                    }
                  `}
                >
                  {item.name}
                </p>

              </div>
            ))}

          </div>


          {/* Animated Content */}
          <div className="mt-5 flex min-h-64 flex-col justify-center">

            <AnimatePresence mode="wait" initial={false}>

              <motion.div
                key={`${currentStage}-${replayKey}`}
                initial={
                  reduceMotion || paused
                    ? false
                    : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion || paused
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8 }
                }
                transition={{
                  duration: reduceMotion || paused ? 0 : 0.3,
                }}
              >

                {/* Stage 1: Resume Scanning */}
                {currentStage === 0 && (
                  <div>

                    <div className="relative overflow-hidden rounded-xl border border-violet-100 bg-slate-50 p-5">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                          <FileText size={22} />
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            Software Developer
                          </h3>

                          <p className="mt-1 text-[10px] text-slate-500">
                            SAMPLE RESUME · PDF
                          </p>
                        </div>

                      </div>

                      <div className="mt-5 space-y-2">
                        <div className="h-2 w-full rounded bg-slate-200" />
                        <div className="h-2 w-4/5 rounded bg-slate-200" />
                        <div className="h-2 w-3/5 rounded bg-slate-200" />
                      </div>

                      <h4 className="mt-5 text-xs font-semibold text-slate-700">
                        Technical Skills
                      </h4>

                      <div className="mt-3 flex flex-wrap gap-2">

                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-violet-100 px-2.5 py-1.5 text-xs text-violet-700"
                          >
                            {skill}
                          </span>
                        ))}

                      </div>

                      <motion.div
                        aria-hidden="true"
                        initial={{ top: '5%' }}
                        animate={{
                          top: paused ? '50%' : ['5%', '95%'],
                        }}
                        transition={{
                          duration: paused ? 0 : 2.7,
                          repeat: paused ? 0 : Infinity,
                          ease: 'linear',
                        }}
                        className="
                          pointer-events-none absolute
                          left-0 right-0 h-0.5
                          bg-violet-500
                          shadow-[0_0_18px_5px_#a78bfa]
                        "
                      />

                    </div>

                    <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-violet-600">
                      <ScanLine size={18} />
                      Scanning resume document
                    </div>

                  </div>
                )}


                {/* Stage 2: Skill Extraction */}
                {currentStage === 1 && (
                  <div>

                    <div className="flex items-center gap-2">

                      <Sparkles
                        size={19}
                        className="text-violet-600"
                      />

                      <h3 className="text-sm font-bold text-slate-900">
                        Extracting Technical Skills
                      </h3>

                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      Identifying skills present in the sample resume.
                    </p>

                    <div className="mt-5 space-y-3">

                      {skills.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={
                            paused
                              ? false
                              : { opacity: 0, x: -12 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: paused ? 0 : index * 0.45,
                            duration: paused ? 0 : 0.4,
                          }}
                          className="
                            flex items-center gap-3
                            rounded-xl border border-emerald-100
                            bg-emerald-50/70 px-4 py-3
                          "
                        >

                          <CheckCircle2
                            size={18}
                            className="text-emerald-600"
                          />

                          <span className="flex-1 text-sm font-medium text-slate-700">
                            {skill}
                          </span>

                          <span className="text-[10px] font-semibold text-emerald-600">
                            DETECTED
                          </span>

                        </motion.div>
                      ))}

                    </div>

                  </div>
                )}


                {/* Stage 3: Job Matching */}
                {currentStage === 2 && (
                  <div>

                    <div className="flex items-center gap-2">
                      <Target size={20} className="text-violet-600" />

                      <h3 className="text-sm font-bold text-slate-900">
                        Matching Job Requirements
                      </h3>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      Comparing resume skills with sample job requirements.
                    </p>

                    <div className="mt-6 space-y-5">

                      {[
                        'Comparing technical skills',
                        'Checking job requirements',
                        'Identifying skill gaps',
                      ].map((item, index) => (
                        <div key={item}>

                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs font-medium text-slate-600">
                              {item}
                            </span>

                            <CheckCircle2
                              size={14}
                              className="text-violet-500"
                            />
                          </div>

                          <div className="h-2 overflow-hidden rounded-full bg-violet-100">

                            <motion.div
                              initial={paused ? false : { width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{
                                duration: paused ? 0 : 1.4,
                                delay: paused ? 0 : index * 0.4,
                              }}
                              className="h-full rounded-full bg-linear-to-r from-violet-500 to-indigo-500"
                            />

                          </div>
                        </div>
                      ))}

                    </div>

                  </div>
                )}


                {/* Stage 4: Final Analysis */}
                {currentStage === 3 && (
                  <div>

                    <div className="flex items-center gap-4">

                      <AnimatedScore
                        paused={paused}
                        reduceMotion={reduceMotion}
                      />

                      <div className="min-w-0 flex-1">

                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                          Strong Skill Match
                        </span>

                        <h3 className="mt-3 text-sm font-semibold text-slate-900">
                          Software Developer
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          Sample analysis successfully completed.
                        </p>

                      </div>

                    </div>


                    <div className="mt-5">

                      <h3 className="text-xs font-semibold text-slate-500">
                        Matched Skills
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-2">

                        {skills.map((skill, index) => (
                          <motion.span
                            key={skill}
                            initial={
                              reduceMotion || paused
                                ? false
                                : { opacity: 0, scale: 0.85 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: reduceMotion || paused ? 0 : 0.3,
                              delay: reduceMotion || paused ? 0 : 0.4 + index * 0.2,
                            }}
                            className="
                              inline-flex items-center gap-1.5
                              rounded-lg bg-emerald-50
                              px-3 py-2 text-xs
                              font-medium text-emerald-700
                            "
                          >

                            <CheckCircle2 size={14} />
                            {skill}

                          </motion.span>
                        ))}

                      </div>

                    </div>


                    <motion.div
                      initial={
                        reduceMotion || paused
                          ? false
                          : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: reduceMotion || paused ? 0 : 1.1,
                        duration: reduceMotion || paused ? 0 : 0.4,
                      }}
                      className="mt-4 rounded-xl border border-amber-100 bg-amber-50/70 p-3"
                    >

                      <div className="flex items-center gap-2">

                        <CircleAlert
                          size={16}
                          className="text-amber-600"
                        />

                        <span className="text-xs font-semibold text-amber-800">
                          Skill Improvement Opportunity
                        </span>

                      </div>

                      <p className="mt-1.5 text-xs text-amber-700">
                        PostgreSQL · Docker
                      </p>

                    </motion.div>

                  </div>
                )}

              </motion.div>

            </AnimatePresence>

          </div>


          {/* Demo Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

            <div className="flex items-center gap-2">

              {currentStage === 3 ? (
                <CheckCircle2
                  size={15}
                  className="text-emerald-500"
                />
              ) : (
                <LoaderCircle
                  size={15}
                  className={`
                    text-violet-500
                    ${paused ? '' : 'motion-safe:animate-spin'}
                  `}
                />
              )}

              <span className="text-[11px] font-medium text-slate-500">
                {paused
                  ? 'Demo paused'
                  : stages[currentStage].status}
              </span>

            </div>

            {!reduceMotion && (
              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => setPaused((previous) => !previous)}
                  aria-label={paused ? 'Play demo' : 'Pause demo'}
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-violet-50 hover:text-violet-600"
                >
                  {paused ? <Play size={15} /> : <Pause size={15} />}
                </button>

                <button
                  type="button"
                  onClick={replayDemo}
                  aria-label="Replay demo"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-violet-50 hover:text-violet-600"
                >
                  <RotateCcw size={15} />
                </button>

              </div>
            )}

          </div>

          <p className="mt-3 text-[10px] leading-relaxed text-slate-500">
            Illustrative preview. No personal resume is being processed.
          </p>

        </div>


        {/* Bottom Feature Cards */}
        <div className="mt-3 grid grid-cols-2 gap-3">

          {[
            {
              icon: Target,
              title: 'Job Matching',
              description: 'Skill-based insights',
              color: 'bg-blue-50 text-blue-600',
            },
            {
              icon: ChartNoAxesColumnIncreasing,
              title: 'Career Growth',
              description: 'Identify skill gaps',
              color: 'bg-violet-50 text-violet-600',
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
              >

                <div className="flex flex-wrap items-center gap-3">

                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.description}
                    </p>
                  </div>

                </div>

              </motion.div>
            )
          })}

        </div>

      </motion.div>
    </div>
  )
}

export default ResumeAnalysisDemo
