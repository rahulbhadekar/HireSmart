
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Plus,
  RefreshCw,
  Trash2,
  Wrench,
} from 'lucide-react'

import {
  getMasterSkills,
  getCandidateSkills,
  addCandidateSkill,
  updateCandidateSkill,
  deleteCandidateSkill,
} from '@/services/skillService'

const PROFICIENCY_OPTIONS = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'Expert',
]

function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (data && typeof data === 'object') {
    for (const value of Object.values(data)) {
      if (Array.isArray(value) && value.length > 0) {
        return String(value[0])
      }
    }
  }

  return error?.message || 'Something went wrong.'
}

export default function CandidateSkills() {
  const [masterSkills, setMasterSkills] = useState([])
  const [candidateSkills, setCandidateSkills] = useState([])
  const [selectedSkill, setSelectedSkill] = useState('')
  const [proficiency, setProficiency] = useState('Beginner')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [busySkillId, setBusySkillId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSkills() {
      try {
        const [master, candidate] = await Promise.all([
          getMasterSkills({ signal: controller.signal }),
          getCandidateSkills({ signal: controller.signal }),
        ])

        if (controller.signal.aborted) return

        setMasterSkills(master)
        setCandidateSkills(candidate)
        setError('')
      } catch (requestError) {
        if (controller.signal.aborted) return
        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSkills()

    return () => controller.abort()
  }, [reloadKey])

  const addedSkillIds = new Set(
    candidateSkills.map((item) => Number(item.skill))
  )

  const availableSkills = masterSkills.filter(
    (item) => !addedSkillIds.has(item.id)
  )

  async function handleAdd(event) {
    event.preventDefault()

    if (!selectedSkill || saving) return

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const created = await addCandidateSkill({
        skill: Number(selectedSkill),
        proficiency,
      })

      setCandidateSkills((previous) => [
        ...previous,
        created,
      ])

      setSelectedSkill('')
      setProficiency('Beginner')
      setSuccess('Skill added successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }

  async function handleUpdate(id, value) {
    if (busySkillId !== null) return

    setBusySkillId(id)
    setError('')
    setSuccess('')

    try {
      const updated = await updateCandidateSkill(id, {
        proficiency: value,
      })

      setCandidateSkills((previous) =>
        previous.map((item) =>
          item.id === id ? updated : item
        )
      )

      setSuccess('Skill proficiency updated.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusySkillId(null)
    }
  }

  async function handleDelete(id) {
    if (busySkillId !== null) return

    const confirmed = window.confirm(
      'Are you sure you want to remove this skill?'
    )

    if (!confirmed) return

    setBusySkillId(id)
    setError('')
    setSuccess('')

    try {
      await deleteCandidateSkill(id)

      setCandidateSkills((previous) =>
        previous.filter((item) => item.id !== id)
      )

      setSuccess('Skill removed successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusySkillId(null)
    }
  }

  function handleRefresh() {
    if (loading || saving || busySkillId !== null) return

    setLoading(true)
    setError('')
    setSuccess('')
    setReloadKey((previous) => previous + 1)
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            My Skills
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your technical skills and proficiency levels.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || saving || busySkillId !== null}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* Add Skill Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Plus size={20} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Add a Skill
            </h2>

            <p className="text-sm text-slate-500">
              Select a skill and your proficiency level.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleAdd}
          className="mt-6 grid gap-4 md:grid-cols-[1fr_1fr_auto]"
        >
          <div>
            <label
              htmlFor="skill"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Skill
            </label>

            <select
              id="skill"
              value={selectedSkill}
              onChange={(event) =>
                setSelectedSkill(event.target.value)
              }
              required
              disabled={loading || saving}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option value="">Select a skill</option>

              {availableSkills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="proficiency"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Proficiency
            </label>

            <select
              id="proficiency"
              value={proficiency}
              onChange={(event) =>
                setProficiency(event.target.value)
              }
              disabled={loading || saving}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              {PROFICIENCY_OPTIONS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={
                loading ||
                saving ||
                busySkillId !== null ||
                !selectedSkill
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <Plus size={17} />
              )}

              {saving ? 'Adding...' : 'Add Skill'}
            </button>
          </div>
        </form>
      </section>

      {/* Skills List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Your Skills
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update your skill levels or remove skills.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
            {candidateSkills.length} Skills
          </span>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading skills...
          </div>
        ) : candidateSkills.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <Wrench
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No skills added yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your first skill to showcase your expertise.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {candidateSkills.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-violet-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {item.skill_name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Technical Skill
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    disabled={busySkillId !== null || saving}
                    aria-label={`Remove ${item.skill_name}`}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor={`proficiency-${item.id}`}
                    className="mb-2 block text-xs font-semibold text-slate-500"
                  >
                    Proficiency Level
                  </label>

                  <select
                    id={`proficiency-${item.id}`}
                    value={item.proficiency || ''}
                    onChange={(event) =>
                      handleUpdate(item.id, event.target.value)
                    }
                    disabled={busySkillId !== null || saving}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-500 disabled:opacity-50"
                  >
                    <option value="">Not specified</option>

                    {PROFICIENCY_OPTIONS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
