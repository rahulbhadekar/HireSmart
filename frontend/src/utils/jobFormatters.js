
const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
})

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})


function toValidNumber(value) {
  if (
    value === null ||
    value === undefined ||
    value === ''
  ) {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) && number >= 0
    ? number
    : null
}


// Format salary in LPA
export function formatSalary(minSalary, maxSalary) {
  const min = toValidNumber(minSalary)
  const max = toValidNumber(maxSalary)

  const toLPA = (value) =>
    numberFormatter.format(value / 100000)

  if (min === null && max === null) {
    return 'Not disclosed'
  }

  if (min === null) {
    return `Up to ₹${toLPA(max)} LPA`
  }

  if (max === null) {
    return `From ₹${toLPA(min)} LPA`
  }

  if (min === max) {
    return `₹${toLPA(min)} LPA`
  }

  return `₹${toLPA(min)} – ${toLPA(max)} LPA`
}


// Format required experience
export function formatExperience(minExperience, maxExperience) {
  const min = toValidNumber(minExperience)
  const max = toValidNumber(maxExperience)

  if (min === null && max === null) {
    return 'Not specified'
  }

  if (min === 0 && max === 0) {
    return 'Fresher'
  }

  if (min === null) {
    return `Up to ${max} ${max === 1 ? 'year' : 'years'}`
  }

  if (max === null) {
    return `${min}+ years`
  }

  if (min === max) {
    return `${min} ${min === 1 ? 'year' : 'years'}`
  }

  return `${min}–${max} years`
}


// Format job type and work mode
export function formatJobLabel(value) {
  if (!value) {
    return 'Not specified'
  }

  return String(value)
    .toLowerCase()
    .split('_')
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')
}


// Format job posted date
export function formatPostedDate(value) {
  if (!value) {
    return 'Date not available'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Date not available'
  }

  return `Posted ${dateFormatter.format(date)}`
}


// Generate company initials
export function getCompanyInitials(companyName) {
  if (!companyName?.trim()) {
    return 'C'
  }

  return companyName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}
