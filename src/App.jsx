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
  /// --- General state -------------------------------------------------------------------------------------------------------
  const [hasSaved, setHasSaved] = useState({
    header: false,
    experience: false, 
    education: false 
  });
  const [isPreview, setIsPreview] = useState(false);

  /// --- Header state ---------------------------------------------------------------------------------------------------------
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    location: '',
  });

  /// --- Experience state ------------------------------------------------------------------------------------------------------
  const [experienceList, setExperienceList] = useState([{
      id: 1,
      companyName: '',
      positionTitle: '',
      jobResponsibility: [],
      dateFrom: '',
      dateTo: ''
  }]);

  /// --- ExperienceItem state --------------------------------------------------------------------------------------------------
  

  /// --- Education state -------------------------------------------------------------------------------------------------------
  const [educationList, setEducationList] = useState([{
        id: 1,
        schoolName: '',
        titleOfStudy: '',
        dateFrom: '',
        dateTo: ''
    }]);

  /// --- General variables & functions -----------------------------------------------------------------------------------------
  const handleHasSaved = (nameSection, booleanValue) => {
    setHasSaved({
      ...hasSaved,
      [nameSection]: booleanValue
    })
  };

  /// --- Header variables & functions ------------------------------------------------------------------------------------------
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  };

  /// --- Experience variables & functions --------------------------------------------------------------------------------------
  
  const specialGuest = experienceList.find(item => item.id === 1);
  const handleExperienceChange = (id, e) => {
    const { name, value } = e.target;
    
    setExperienceList(prevExperienceList =>
      prevExperienceList.map(item => {
        if (item.id === id) {
          if (name === 'jobResponsibility') {
            return { ...item, tempResp: value };
          }
          return { ...item, [name]: value };
        }
        return item;
      })
    );
  };

  const handleAddResp = (id) => {
    setExperienceList(prevExperienceList =>
      prevExperienceList.map(item => {
        if (item.id === id && item.tempResp?.trim()) {
          return {
            ...item,
            jobResponsibility: [...item.jobResponsibility, item.tempResp.trim()],
            tempResp: ''
          };
        }
        return item;
      })
    );
  };

  /// --- ExperienceItem variables & functions --------------------------------------------------------------------------------------
  const handleIdChange = () => {
    setExperienceList(prevExperienceList => 
      [...prevExperienceList.map(item => {
        if (item.id === 1) {
          return {
          ...item,
          id: crypto.randomUUID()
          }
        }
        return item;
      }), {
        id: 1,
        companyName: '',
        positionTitle: '',
        jobResponsibility: [],
        dateFrom: '',
        dateTo: ''
      }]
    )
  };
 
  /// --- Education variables & functions -------------------------------------------------------------------------------------------
  const specialGuestEducation = educationList.find(item => item.id === 1);

  const handleEducationChange = (id, e) => {
      setEducationList(prevEducationList =>
          prevEducationList.map(item => {
            const {name, value} = e.target;

            if (item.id === id) {
              return {
                ...item, 
                [name] : value
              }
            } return item;
          }
        )
      )
    };
  
  const handleIdChangeEducation = () => {
    setEducationList(prevEducationList =>
      [...prevEducationList.map(item => {
        if (item.id === 1) {
          return {
            ...item,
            id: crypto.randomUUID()
          }
        } return item;
      }), {
        id: 1,
        schoolName: '',
        titleOfStudy: '',
        dateFrom: '',
        dateTo: ''
      }
    ])
  };

  return (
    <>
      {!isPreview ? (
        <div className='cv-container'>
          <Header user={user} onChange={handleChange} onSave={handleHasSaved} headerHasSaved={hasSaved.header}/>
          {experienceList.filter((item) => item.id !== 1).map((item) => 
              <ExperienceItem key={item.id} item={item} onExperienceItemChange={handleExperienceChange} onJobRespItemChange={handleAddResp} />    
          )}
          <Experience onSave={handleHasSaved} experienceList={experienceList} onIdChange={handleIdChange} onExperienceChange={handleExperienceChange} experienceHasSaved={hasSaved.experience} onJobRespChange={handleAddResp} data={specialGuest}/>
          {educationList.filter(item => item.id !== 1).map((item) => 
              <EducationItem key={item.id} item={item} onEducationChange={handleEducationChange} />    
          )}
          <Educational onSave={handleHasSaved} educationList={educationList} onIdChange={handleIdChangeEducation} onEducationChange={handleEducationChange} educationHasSaved={hasSaved.education} data={specialGuestEducation}/>
          <button className='preview-CV' onClick={() => setIsPreview(true)}>Preview CV</button>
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
            <h2 className="experience-h2-preview">PROFESSIONAL EXPERIENCE</h2>
            {experienceList.filter(item => {
              if (item.id === 1) {
                return (
                  item.companyName.trim() !== '' ||
                  item.positionTitle.trim() !== '' ||
                  item.dateFrom.trim() !== '' ||
                  item.dateTo.trim() !== '' ||
                  item.tempResp?.trim()
                )
              } return true;
            }).map((item) => {
              const displayItem = item.tempResp?.trim()
                ? { ...item, jobResponsibility: [...item.jobResponsibility, item.tempResp.trim()] }
                : item;
                
              return <ExperiencePreview key={item.id} item={displayItem}/>    
            })}
            <h2 className="education-h2-preview">EDUCATION</h2>
            {educationList.filter(item => {
              if (item.id === 1) {
                return (
                  item.schoolName.trim() !== '' ||
                  item.titleOfStudy.trim() !== '' ||
                  item.dateFrom.trim() !== '' ||
                  item.dateTo.trim() !== ''
                )
              } return true;
            }).map((item) =>
              <EducationPreview key={item.id} item={item}/>    
            )}
            <button className='edit-CV' onClick={() => setIsPreview(false)}>Edit CV</button>
        </div>
      )}
    </>
  )
}