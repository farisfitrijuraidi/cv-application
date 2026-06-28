import React, { useState } from "react";
import '../styles/Educational.css';
import { Icon } from '@mdi/react';
import { mdiClose } from '@mdi/js';

export const Educational = ({onAddEducation, educationHasSaved, onSave}) => {
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        schoolName: '',
        titleOfStudy: '',
        dateFrom: '',
        dateTo: ''
    }); 

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    } 

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddEducation(data);
        onSave('education', true);
        setData({
            id: crypto.randomUUID(),
            schoolName: '',
            titleOfStudy: '',
            dateFrom: '',
            dateTo: ''
        });
    }

    return (
        <>
            {educationHasSaved ? (<button onClick={() => onSave('education', false)}>Add New Education</button>) : (
            <div className="education-container">
                <div className="education-edit">
                    <h2 className="education-h2">EDUCATION</h2>
                    <span className="close-button" onClick={() => onSave('education', true)}><Icon path={mdiClose} size={1} /></span>
                </div>
                <form onSubmit={handleSubmit}>
                    <label>School Name<input name="schoolName" type="text"  value={data.schoolName} onChange={handleChange}  required/></label>
                    <label>Title of Study<input name="titleOfStudy" type="text" value={data.titleOfStudy} onChange={handleChange}  required/></label>
                    <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={handleChange}  required/></label>
                    <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={handleChange}  required/></label>
                    <button className="edu-button" >Save Education</button>
                </form>
            </div>
            )}
        </>
    )
}