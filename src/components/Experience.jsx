import React, { useState } from "react";
import { ExperienceItem } from './ExperienceItem.jsx';

export const Experience = ({onSubmit}) => {
    const [isSubmit, setIsSubmit] = useState(false);
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        companyName: '',
        positionTitle: '',
        jobResponsibility: '',
        dateFrom: '',
        dateTo: ''
    });
    const [experienceList, setExperienceList] = useState([]);

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        onSubmit(e);
        setExperienceList([
            ...experienceList,
            data
        ]);
        setData({
            id: crypto.randomUUID(),
            companyName: '',
            positionTitle: '',
            jobResponsibility: '',
            dateFrom: '',
            dateTo: ''
        });
        setIsSubmit(true);
    }

    const updateExperience = (obj) => {
        setExperienceList(prevExperienceList =>
            prevExperienceList.map(item => item.id === obj.id ? obj : item)
        )
    }

    return (
        <div className="experience-container">
            <h2>Work Experience</h2>
            {experienceList.map((item, index) => 
                <ExperienceItem key={index} item={item} onSubmit={updateExperience}/>    
            )}
            {!isSubmit ? (
                <form onSubmit={handleSubmit}>
                    <input name="companyName" type="text" placeholder="Company Name" value={data.companyName} onChange={handleChange}/>
                    <input name="positionTitle" type="text" placeholder="Position Title" value={data.positionTitle} onChange={handleChange}/>
                    <textarea name="jobResponsibility" placeholder="Job Responsibility" rows="5" cols="33" value={data.jobResponsibility} onChange={handleChange}/>
                    <input name="dateFrom" type="date" value={data.dateFrom} onChange={handleChange}/>
                    <input name="dateTo" type="date" value={data.dateTo} onChange={handleChange}/>
                    <button>Submit</button>
                </form>
                ) : (<button onClick={() => setIsSubmit(false)}>Add New Experience</button>)
            }
        </div>
    )
}