import {  useState  } from "react"
import "../styles/GeneralInfo.css"

function GeneralInfo({ data, onSave}) {
    const [isEditing, setIsEditing] = useState(true)
    const [formData, setFormData] = useState(data)

    function handleChange(e) {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    function handleSubmit() {
        onSave(formData)
        setIsEditing(false)
    }

    return (
    <div className="section">
      <h2>Informazioni generali</h2>

      {isEditing ? (
        <div>
          <input
            name="name"
            placeholder="Nome e cognome"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Telefono"
            value={formData.phone}
            onChange={handleChange}
          />
          <button onClick={handleSubmit}>Salva</button>
        </div>
      ) : (
        <div>
          <p>{formData.name}</p>
          <p>{formData.email}</p>
          <p>{formData.phone}</p>
          <button onClick={() => setIsEditing(true)}>Modifica</button>
        </div>
      )}
    </div>
  )
}

export default GeneralInfo