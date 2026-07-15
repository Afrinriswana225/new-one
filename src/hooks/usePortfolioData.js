import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import {
  profile as staticProfile,
  stats as staticStats,
  socials as staticSocials,
  skillGroups as staticSkillGroups,
  orbitIcons as staticOrbitIcons,
  projects as staticProjects,
  experience as staticExperience,
} from '../data/content'

// ---------------------------------------------------------------------------
// Helpers — shape raw Supabase rows into the same structure used by components
// ---------------------------------------------------------------------------

function shapeProfile(rows) {
  if (!rows || rows.length === 0) return null
  const r = rows[0]
  return {
    name:      r.name,
    role:      r.role,
    titles:    r.titles ?? [],
    bio:       r.bio,
    resumeUrl: r.resume_url,
    email:     r.email,
    location:  r.location,
  }
}

function shapeSkillGroups(groups, skills) {
  if (!groups || groups.length === 0) return []
  return groups.map((g) => ({
    group:  g.group_name,
    skills: skills
      .filter((s) => s.skill_group_id === g.id)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((s) => ({ name: s.name, level: s.level })),
  }))
}

function shapeProjects(rows) {
  if (!rows) return []
  return rows.map((r) => ({
    id:          r.id,
    name:        r.name,
    description: r.description,
    image:       r.image_url ?? null,
    tags:        r.tags ?? [],
    live:        r.live_url ?? '',
    github:      r.github_url ?? '',
    caseStudy:   r.case_study ?? null,
  }))
}

function shapeExperience(rows) {
  if (!rows) return []
  return rows.map((r) => ({
    id:          r.id,
    date:        r.date_label,
    role:        r.role,
    company:     r.company,
    description: r.description,
  }))
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function usePortfolioData() {
  const [data, setData] = useState({
    profile:     staticProfile,
    stats:       staticStats,
    socials:     staticSocials,
    skillGroups: staticSkillGroups,
    orbitIcons:  staticOrbitIcons,
    projects:    staticProjects,
    experience:  staticExperience,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchAll() {
      try {
        const [
          profileRes,
          statsRes,
          socialsRes,
          skillGroupsRes,
          skillsRes,
          orbitIconsRes,
          projectsRes,
          experienceRes,
        ] = await Promise.all([
          supabase.from('profile').select('*').order('updated_at', { ascending: false }).limit(1),
          supabase.from('stats').select('*').order('sort_order'),
          supabase.from('socials').select('*').order('sort_order'),
          supabase.from('skill_groups').select('*').order('sort_order'),
          supabase.from('skills').select('*').order('sort_order'),
          supabase.from('orbit_icons').select('*').order('sort_order'),
          supabase.from('projects').select('*').order('sort_order'),
          supabase.from('experience').select('*').order('sort_order'),
        ])

        // Check for any Supabase errors
        const errors = [
          profileRes, statsRes, socialsRes, skillGroupsRes,
          skillsRes, orbitIconsRes, projectsRes, experienceRes,
        ].map((r) => r.error).filter(Boolean)

        if (errors.length > 0) {
          throw new Error(errors.map((e) => e.message).join('; '))
        }

        if (cancelled) return

        const shapedProfile     = shapeProfile(profileRes.data)
        const shapedSkillGroups = shapeSkillGroups(skillGroupsRes.data, skillsRes.data)
        const shapedProjects    = shapeProjects(projectsRes.data)
        const shapedExperience  = shapeExperience(experienceRes.data)

        setData({
          profile:     shapedProfile     ?? staticProfile,
          stats:       statsRes.data?.length     ? statsRes.data     : staticStats,
          socials:     socialsRes.data?.length    ? socialsRes.data   : staticSocials,
          skillGroups: shapedSkillGroups.length   ? shapedSkillGroups : staticSkillGroups,
          orbitIcons:  orbitIconsRes.data?.length
            ? orbitIconsRes.data.map((o) => o.label)
            : staticOrbitIcons,
          projects:    shapedProjects.length      ? shapedProjects    : staticProjects,
          experience:  shapedExperience.length    ? shapedExperience  : staticExperience,
        })
        setError(null)
      } catch (err) {
        if (!cancelled) {
          console.error('[usePortfolioData] Supabase fetch failed — using static fallback.', err)
          setError(err.message)
          // Keep the static defaults already in state — no further action needed
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchAll()
    return () => { cancelled = true }
  }, [])

  return { ...data, loading, error }
}
