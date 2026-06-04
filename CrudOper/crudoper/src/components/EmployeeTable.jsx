export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (!employees.length) {
    return (
      <section className="card">
        <div className="empty">No employees yet. Add your first employee.</div>
      </section>
    )
  }

  return (
    <section className="card">
      <div className="cardHeader">
        <h2>Employee List</h2>
        <div className="subtle">Total: {employees.length}</div>
      </div>

      <div className="tableWrap">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th className="actionsCol">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e.id}>
                <td className="nameCell">{e.name}</td>
                <td>{e.email}</td>
                <td>{e.department}</td>
                <td className="mono">${Number(e.salary).toLocaleString()}</td>
                <td className="actionsCol">
                  <div className="rowActions">
                    <button
                      type="button"
                      className="btn btnSmall btnSecondary"
                      onClick={() => onEdit(e)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btnSmall btnDanger"
                      onClick={() => onDelete(e)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

