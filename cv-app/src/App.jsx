import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'
import './App.css'

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: '',
    email: '',
    phone: '',
  })

  const [education, setEducation] = useState({
    school: '',
    degree: '',
    dateFrom: '',
    dateTo: '',
  })

  const [experience, setExperience] = useState({
    company: '',
    role: '',
    responsibilities: '',
    dateFrom: '',
    dateTo: '',
  })

  return (
    <div className="app">
      <h1>Il mio CV</h1>
      <GeneralInfo data={generalInfo} onSave={setGeneralInfo} />
      <Education data={education} onSave={setEducation} />
      <Experience data={experience} onSave={setExperience} />
    </div>
  )
}

export default App