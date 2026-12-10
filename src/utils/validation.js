// Form validation rules. Each rule returns an error message, or '' when the value is fine.

export const required = (label) => (v) =>                     // field must not be empty
  String(v ?? '').trim() ? '' : `${label} is required`

export const email = (v) =>                                   // simple e-mail shape check
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim()) ? '' : 'Enter a valid e-mail address'

export const password = (v) => {                              // password strength rule
  if (!v || v.length < 8) return 'Use at least 8 characters'  // minimum length
  if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Use letters and at least one number' // mix of letters + digits
  return ''                                                   // strong enough
}

export const phone = (v) =>                                   // Indian 10-digit mobile number
  /^[6-9]\d{9}$/.test(String(v).trim()) ? '' : 'Enter a valid 10-digit mobile number'

export const usn = (v) =>                                     // University Seat Number, e.g. 1HH23CS001
  /^[0-9][A-Z]{2}\d{2}[A-Z]{2,3}\d{3}$/i.test(String(v).trim()) ? '' : 'USN should look like 1HH23CS001'

// Run all rules: validate(values, { email: [required('E-mail'), email] }) → { email: 'message' }
export function validate(values, schema) {
  const errors = {}                                           // collected error messages
  for (const [field, rules] of Object.entries(schema)) {      // go through every field
    for (const rule of rules) {                               // and every rule for that field
      const message = rule(values[field])                     // run the rule
      if (message) { errors[field] = message; break }         // keep the first error only
    }
  }
  return errors                                               // empty object = form is valid
}
