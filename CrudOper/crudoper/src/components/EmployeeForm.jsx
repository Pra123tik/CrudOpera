import { useEffect, useMemo, useState } from 'react'

const makeId = () => crypto.randomUUID?.() ?? String(Date.now())

function normalizeString(value) {
  return (value ?? '').toString().trim()
}

export default function EmployeeForm({
  mode,
  initialValues,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [salary, setSalary] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Update local draft state when editing changes.
    if (!initialValues) return

    setName(initialValues.name ?? '')
    setEmail(initialValues.email ?? '')
    setDepartment(initialValues.department ?? '')
    setSalary(
      initialValues.salary === 0 || initialValues.salary
        ? String(initialValues.salary)
        : '',
    )
    setErrors({})
  }, [initialValues])


  const title = mode === 'edit' ? 'Edit Employee' : 'Add Employee'

  const validators = useMemo(
    () => ({
      name: (v) => {
        const s = normalizeString(v)
        if (!s) return 'Name is required.'
        if (s.length < 2) return 'Name must be at least 2 characters.'
        return ''
      },
      email: (v) => {
        const s = normalizeString(v)
        if (!s) return 'Email is required.'
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
        if (!ok) return 'Email must be valid.'
        return ''
      },
      department: (v) => {
        const s = normalizeString(v)
        if (!s) return 'Department is required.'
        if (s.length < 2) return 'Department must be at least 2 characters.'
        return ''
      },
      salary: (v) => {
        const s = normalizeString(v)
        if (!s) return 'Salary is required.'
        const n = Number(s)
        if (!Number.isFinite(n)) return 'Salary must be a number.'
        if (n <= 0) return 'Salary must be greater than 0.'
        if (n > 10000000) return 'Salary looks too high.'
        return ''
      },
    }),
    [],
  )

  function validate() {
    const next = {
      name: validators.name(name),
      email: validators.email(email),
      department: validators.department(department),
      salary: validators.salary(salary),
    }

    const hasErrors = Object.values(next).some(Boolean)
    setErrors(next)
    return !hasErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      // id is managed by parent; keep stable shape
      id: initialValues?.id ?? makeId(),
      name: normalizeString(name),
      email: normalizeString(email),
      department: normalizeString(department),
      salary: Number(normalizeString(salary)),
    }

    onSubmit(payload)
  }

  const canCancel = mode === 'edit'

  return (
    <section className="card">
      <div className="cardHeader">
        <h2>{title}</h2>
        {canCancel && (
          <button type="button" className="btn btnGhost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label className="field">
          <span className="label">Employee Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John Doe"
            className={errors.name ? 'input inputError' : 'input'}
            autoComplete="off"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <label className="field">
          <span className="label">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. john@company.com"
            className={errors.email ? 'input inputError' : 'input'}
            autoComplete="off"
            inputMode="email"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label className="field">
          <span className="label">Department</span>
          <input
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="e.g. Engineering"
            className={errors.department ? 'input inputError' : 'input'}
            autoComplete="off"
          />
          {errors.department && (
            <span className="error">{errors.department}</span>
          )}
        </label>

        <label className="field">
          <span className="label">Salary</span>
          <input
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="e.g. 75000"
            className={errors.salary ? 'input inputError' : 'input'}
            inputMode="decimal"
          />
          {errors.salary && <span className="error">{errors.salary}</span>}
        </label>

        <div className="formActions">
          <button type="submit" className="btn btnPrimary">
            {mode === 'edit' ? 'Save Changes' : 'Add Employee'}
          </button>
        </div>
      </form>
    </section>
  )
}

