import React, { useState } from "react";
import { EducationItem } from './EducationItem.jsx';
import '../styles/Educational.css';

export const Educational = ({onSubmit}) => {
    const [isSubmit, setIsSubmit] = useState(false);
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        schoolName: '',
        titleOfStudy: '',
        dateofStudy: ''
    });
    const [educationList, setEducationList] = useState([]);

    const handleSubmit = (e) => {
        const hasOne = educationList.some(obj => obj.id === data.id);
       
        if (!hasOne) {
            onSubmit(e);
            setEducationList([
                ...educationList,
                data
            ])
            setData({
                id: crypto.randomUUID(),
                schoolName: '',
                titleOfStudy: '',
                dateofStudy: ''
            })
            setIsSubmit(true);
        }
    } 
        
    const updateEducation = (obj) => {
        setEducationList(prevList =>
            prevList.map(item => item.id === obj.id ? obj : item)
        )   
    }
            
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name] : e.target.value
        })
    }

    return (
        <div className="education-container">  
            <h2>Education</h2>
            {educationList.map((item, index) => (
                <EducationItem key={index} item={item} onSubmit={updateEducation} />
            ))}
            {!isSubmit ? (
                <form onSubmit={handleSubmit}>
                    <label>School Name<input name="schoolName" type="text" value={data.schoolName} onChange={handleChange}/></label>
                    <label>Title of Study<input name="titleOfStudy" type="text" value={data.titleOfStudy} onChange={handleChange}/></label>
                    <label>Date<input name="dateofStudy" type="date" value={data.dateofStudy} onChange={handleChange}/></label>
                    <button className="education-button">Save Education</button>
                </form>) : (<button onClick={() => setIsSubmit(false)}>Add More Education</button>)
            }
        </div>
    )
}