import { useState } from 'react'
import '../styles/Experience.css'

function Experience({ data, onSave }) {
  const [isEditing, setIsEditing] = useState(true)
  const [formData, setFormData] = useState(data)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit() {
    onSave(formData)
    setIsEditing(false)
  }

  return (
    <div className="section">
      <h2>Esperienza lavorativa</h2>

      {isEditing ? (
        <div>
          <input
            name="company"
            placeholder="Nome azienda"
            value={formData.company}
            onChange={handleChange}
          />
          <input
            name="role"
            placeholder="Ruolo"
            value={formData.role}
            onChange={handleChange}
          />
          <textarea
            name="responsibilities"
            placeholder="Responsabilità principali"
            value={formData.responsibilities}
            onChange={handleChange}
          />
          <input
            name="dateFrom"
            placeholder="Data inizio"
            value={formData.dateFrom}
            onChange={handleChange}
          />
          <input
            name="dateTo"
            placeholder="Data fine"
            value={formData.dateTo}
            onChange={handleChange}
          />
          <button onClick={handleSubmit}>Salva</button>
        </div>
      ) : (
        <div>
          <p>{formData.company}</p>
          <p>{formData.role}</p>
          <p>{formData.responsibilities}</p>
          <p>{formData.dateFrom} - {formData.dateTo}</p>
          <button onClick={() => setIsEditing(true)}>Modifica</button>
        </div>
      )}
    </div>
  )
}

export default Experience