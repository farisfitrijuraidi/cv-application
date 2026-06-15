import './styles/App.css'
import React, { useState } from "react";
import { Header } from './components/Header.jsx';
import { Educational } from './components/Educational.jsx';
import { Experience } from './components/Experience.jsx';

export const App = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    location: '',
  })
  const [experienceList, setExperienceList] = useState([]);
  const [isPreview, setIsPreview] = useState(false);
  const [hasSaved, setHasSaved] = useState({
    header: false,
    experience: true, //will be set to false when the component is complete
    education: true //will be set to false when the component is complete
  });

  const handleHasSaved = (nameSection, booleanValue) => {
    setHasSaved({
      ...hasSaved,
      [nameSection]: booleanValue
    })
  }

  const updateExperience = (obj) => {
      setExperienceList(prevExperienceList =>
          prevExperienceList.map(item => item.id === obj.id ? obj : item)
      )
  }
  
  const addExperience = (obj) => {
    setExperienceList([
        ...experienceList,
        obj
    ]);
  }
  
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  const handlePreview = () => {
    const emptyValues = Object.values(user).some(value => value === '');
    const unSavedButton = Object.values(hasSaved).some(value => value === false);
    if (emptyValues === false && unSavedButton === false) {
      setIsPreview(true);
    }
  }

  return (
    <>
      {!isPreview ? (
        <div className='cv-container'>
          <Header user={user} onChange={handleChange} onSave={handleHasSaved} headerHasSaved={hasSaved.header}/>
          <Experience updateExperience={updateExperience} onAddExperience={addExperience}/>
          <Educational />
          <button onClick={handlePreview}>Preview CV</button>
        </div>
      ) : (
        <div className='preview-container'>
            <div className="top-info">
                <p>{user.phoneNumber}</p>
                <p>{user.email}</p>
                <p>{user.location}</p>
            </div>
            <div className="horizontal-line"></div>
            <div className="header-name">
                <h1 className="header-firstName">{user.firstName.toUpperCase()}</h1>
                <h2 className="header-lastName">{user.lastName.toUpperCase()}</h2>
            </div>
            <button onClick={() => setIsPreview(false)}>Edit CV</button>
        </div>
      )}
    </>
  )
}