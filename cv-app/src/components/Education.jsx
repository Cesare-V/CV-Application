import { useState } from 'react'
import '../styles/Education.css'

function Education({ data, onSave }) {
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
      <h2>Istruzione</h2>

      {isEditing ? (
        <div>
          <input
            name="school"
            placeholder="Nome scuola / università"
            value={formData.school}
            onChange={handleChange}
          />
          <input
            name="degree"
            placeholder="Titolo di studio"
            value={formData.degree}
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
          <p>{formData.school}</p>
          <p>{formData.degree}</p>
          <p>{formData.dateFrom} - {formData.dateTo}</p>
          <button onClick={() => setIsEditing(true)}>Modifica</button>
        </div>
      )}
    </div>
  )
}

export default Education