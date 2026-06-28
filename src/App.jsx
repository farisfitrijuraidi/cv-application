import './styles/App.css'
import React, { useState } from "react";
import { Header } from './components/Header.jsx';
import { Experience } from './components/Experience.jsx';
import { ExperienceItem } from './components/ExperienceItem.jsx';
import { ExperiencePreview } from './components/ExperiencePreview.jsx';
import { Educational } from './components/Educational.jsx';
import { EducationItem } from './components/EducationItem.jsx';
import { EducationPreview } from './components/EducationPreview.jsx';

export const App = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    location: '',
  })
  const [experienceList, setExperienceList] = useState([]);
  const [educationList, setEducationList] = useState([]);
  const [isPreview, setIsPreview] = useState(false);
  const [hasSaved, setHasSaved] = useState({
    header: false,
    experience: false, 
    education: false 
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
  
  const updateEducation = (obj) => {
      setEducationList(prevEducationList =>
          prevEducationList.map(item => item.id === obj.id ? obj : item)
      )
  }

  const addExperience = (obj) => {
    const foundObj = experienceList.some(item => item.id === obj.id);
    if (!foundObj) {
      setExperienceList([
          ...experienceList,
          obj
      ]);
    }
  }

  const addEducation = (obj) => {
    const foundObj = educationList.some(item => item.id === obj.id);
    if (!foundObj) {
      setEducationList([
          ...educationList,
          obj
      ]);
    }
  }
  
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  const handlePreview = () => {
    // const emptyValues = Object.values(user).some(value => value === '');
    const unSavedButton = Object.values(hasSaved).some(value => value === true);
    if (unSavedButton === true) {
      setIsPreview(true);
    }
  }

  return (
    <>
      {!isPreview ? (
        <div className='cv-container'>
          <Header user={user} onChange={handleChange} onSave={handleHasSaved} headerHasSaved={hasSaved.header}/>
          {experienceList.map((item, index) => 
              <ExperienceItem key={index} item={item} onSubmit={updateExperience}/>    
          )}
          <Experience onSave={handleHasSaved} onAddExperience={addExperience} experienceHasSaved={hasSaved.experience}/>
          {educationList.map((item, index) => 
              <EducationItem key={index} item={item} onSubmit={updateEducation}/>    
          )}
          <Educational onSave={handleHasSaved} onAddEducation={addEducation} educationHasSaved={hasSaved.education}/>
          <button className='preview-CV' onClick={handlePreview}>Preview CV</button>
        </div>
      ) : (
        <div className='preview-container'>
            <div className="top-info">
                <p>{hasSaved.header === false ? '' : user.phoneNumber}</p>
                <p>{hasSaved.header === false ? '' : user.email}</p>
                <p>{hasSaved.header === false ? '' : user.location}</p>
            </div>
            <div className="horizontal-line"></div>
            <div className="header-name">
                <h1 className="header-firstName">{hasSaved.header === false ? '' : user.firstName.toUpperCase()}</h1>
                <h2 className="header-lastName">{hasSaved.header === false ? '' : user.lastName.toUpperCase()}</h2>
            </div>
            {experienceList.map((item, index) => 
              <ExperiencePreview key={index} item={item} onSubmit={updateExperience}/>    
            )}
            {educationList.map((item, index) => 
              <EducationPreview key={index} item={item} onSubmit={updateEducation}/>    
            )}
            <button className='edit-CV' onClick={() => setIsPreview(false)}>Edit CV</button>
        </div>
      )}
    </>
  )
}