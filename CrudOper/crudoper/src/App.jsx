import { useEffect, useMemo, useState } from 'react'
import ConfirmDialog from './components/ConfirmDialog'
import EmployeeForm from './components/EmployeeForm'
import EmployeeTable from './components/EmployeeTable'

const STORAGE_KEY = 'crudoper_employees_v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function makeId() {
  return crypto.randomUUID?.() ?? String(Date.now())
}

function normalizeString(value) {
  return (value ?? '').toString().trim()
}

const seedEmployees = [
  {
    id: 'e1',
    name: 'Alice Johnson',
    email: 'alice@company.com',
    department: 'Engineering',
    salary: 92000,
  },
  {
    id: 'e2',
    name: 'Michael Smith',
    email: 'michael@company.com',
    department: 'Design',
    salary: 78000,
  },
]

export default function App() {
  const [employees, setEmployees] = useState([])

  const [mode, setMode] = useState('add') // 'add' | 'edit'
  const [draft, setDraft] = useState(null)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState(null)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    let next = seedEmployees

    if (raw) {
      const parsed = safeParse(raw)
      if (Array.isArray(parsed)) next = parsed
    }

    // setState is fine here; lint rule triggered by a direct early set.
    setEmployees(next)
  }, [])


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees])



  function handleAddOrSave(values) {
    if (mode === 'add') {
      // unique email
      const email = normalizeString(values.email).toLowerCase()
      const taken = employees.some((e) => normalizeString(e.email).toLowerCase() === email)
      if (taken) {
        alert('Email already exists. Please use a different email.')
        return
      }

      setEmployees((prev) => [{ ...values, id: makeId() }, ...prev])
      return
    }

    // edit
    setEmployees((prev) =>
      prev.map((e) => (e.id === values.id ? { ...e, ...values } : e)),
    )
    setMode('add')
    setDraft(null)
  }

  function startEdit(employee) {
    setMode('edit')
    setDraft(employee)
  }

  function cancelEdit() {
    setMode('add')
    setDraft(null)
  }

  function requestDelete(employee) {
    setPendingDelete(employee)
    setConfirmOpen(true)
  }

  function confirmDelete() {
    if (!pendingDelete) return
    setEmployees((prev) => prev.filter((e) => e.id !== pendingDelete.id))
    setConfirmOpen(false)
    setPendingDelete(null)

    if (mode === 'edit' && draft?.id === pendingDelete.id) {
      cancelEdit()
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="brand">
            <h1>Employee CRUD</h1>
            <p>Add, edit, view, and delete employees.</p>
          </div>
          <div className="badge" aria-live="polite">
            Stored in localStorage • {employees.length} employees
          </div>
        </header>

        <div className="grid">
          <EmployeeForm
            mode={mode}
            initialValues={draft}
            onSubmit={handleAddOrSave}
            onCancel={cancelEdit}
          />

          <EmployeeTable
            employees={employees}
            onEdit={startEdit}
            onDelete={requestDelete}
          />
        </div>

        <ConfirmDialog
          open={confirmOpen}
          title="Delete employee?"
          message={
            pendingDelete
              ? `Are you sure you want to delete ${pendingDelete.name}? This cannot be undone.`
              : ''
          }
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => {
            setConfirmOpen(false)
            setPendingDelete(null)
          }}
        />
      </div>
    </div>
  )
}

