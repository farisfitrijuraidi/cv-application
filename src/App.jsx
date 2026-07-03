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
  const [data, setData] = useState({
      id: crypto.randomUUID(),
      companyName: '',
      positionTitle: '',
      jobResponsibility: [],
      dateFrom: '',
      dateTo: ''
  }); 
  const [currentResp, setCurrentResp] = useState('');
  const [experienceList, setExperienceList] = useState([]);

  /// --- ExperienceItem state --------------------------------------------------------------------------------------------------
  const [expData, setExpData] = useState({
      id: data.id,
      companyName: data.companyName,
      positionTitle: data.positionTitle,
      jobResponsibility: data.jobResponsibility,
      dateFrom: data.dateFrom,
      dateTo: data.dateTo
  }); 
  const [currentItemResp, setCurrentItemResp] = useState('');

  /// --- Education state -------------------------------------------------------------------------------------------------------
  const [educationList, setEducationList] = useState([]);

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
  let fullJobResp = [...data.jobResponsibility];
  let fullExperienceList = [...experienceList];
  console.log(fullExperienceList);
  
  if (currentResp.trim() === '') {
    fullJobResp = [...data.jobResponsibility];
  } else {
    fullJobResp = [...data.jobResponsibility, currentResp.trim()];
  }
  const localObj = {
      ...data,
      jobResponsibility : fullJobResp
  };
  const localObjLength = Object.values(localObj).filter(item => item === '').length;
  if (localObjLength === 4 & localObj.jobResponsibility.length === 0) {
    fullExperienceList = [...experienceList];
  } else {
    fullExperienceList = [...experienceList, localObj];
  }

  console.log(fullJobResp);
  console.log(fullExperienceList);
  console.log(experienceList);
  const handleExperienceChange = (e) => {
    if (e.target.name !== 'jobResponsibility') {
        setData({
        ...data,
        [e.target.name]: e.target.value
        })
    } else {
        setCurrentResp(e.target.value);
    }
  };

  const handleExperienceEmpty = () => {
    setData({
      id: crypto.randomUUID(),
      companyName: '',
      positionTitle: '',
      jobResponsibility: [],
      dateFrom: '',
      dateTo: ''
    });
  };

  const handleJobRespChange = () => {
    setData({
        ...data,
        jobResponsibility : [...data.jobResponsibility, currentResp]
    })
  };

  const handleCurrentResp = () => {
    setCurrentResp('');
  };

  const addExperience = (obj) => {
    const foundObj = experienceList.some(item => item.id === obj.id);
    if (!foundObj) {
      setExperienceList([
          ...experienceList,
          obj
      ]);
    }
  };

  /// --- ExperienceItem variables & functions --------------------------------------------------------------------------------------
  const handleLocalObj = (obj) => {
    setData({...obj});
  }
  
  const handleExperienceItemChange = (e) => {
    if (e.target.name !== 'jobResponsibility') {
        setExpData({
        ...expData,
        [e.target.name]: e.target.value
        })
    } else {
        setCurrentItemResp(e.target.value);
    }
  };

  const handleJobRespItemChange = () => {
    setExpData({
        ...expData,
        jobResponsibility : [...expData.jobResponsibility, currentResp]
    })
  };

  const updateExperience = (obj) => {
      setExperienceList(prevExperienceList =>
          prevExperienceList.map(item => item.id === obj.id ? obj : item)
      )
  };

  /// --- Education variables & functions -------------------------------------------------------------------------------------------
  const updateEducation = (obj) => {
      setEducationList(prevEducationList =>
          prevEducationList.map(item => item.id === obj.id ? obj : item)
      )
  };

  const addEducation = (obj) => {
    const foundObj = educationList.some(item => item.id === obj.id);
    if (!foundObj) {
      setEducationList([
          ...educationList,
          obj
      ]);
    }
  };

  return (
    <>
      {!isPreview ? (
        <div className='cv-container'>
          <Header user={user} onChange={handleChange} onSave={handleHasSaved} headerHasSaved={hasSaved.header}/>
          {fullExperienceList.map((item) => 
              <ExperienceItem key={item.id} item={item} onSubmit={updateExperience} onLocalObj={handleLocalObj} onExperienceItemChange={handleExperienceItemChange} 
              onRespItemChange={handleCurrentResp} onJobRespItemChange={handleJobRespItemChange} currentItemResp={currentItemResp} />    
          )}
          <Experience onSave={handleHasSaved} onAddExperience={addExperience} onRespChange={handleCurrentResp} onExperienceEmpty={handleExperienceEmpty} 
          onExperienceChange={handleExperienceChange} experienceHasSaved={hasSaved.experience} currentResp={currentResp} onJobRespChange={handleJobRespChange} data={data}/>
          {educationList.map((item) => 
              <EducationItem key={item.id} item={item} onSubmit={updateEducation} />    
          )}
          <Educational onSave={handleHasSaved} onAddEducation={addEducation} educationHasSaved={hasSaved.education}/>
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
            {fullExperienceList.map((item) => 
              <ExperiencePreview key={item.id} item={item}/>    
            )}
            <h2 className="education-h2-preview">EDUCATION</h2>
            {educationList.map((item) => 
              <EducationPreview key={item.id} item={item}/>    
            )}
            <button className='edit-CV' onClick={() => setIsPreview(false)}>Edit CV</button>
        </div>
      )}
    </>
  )
}