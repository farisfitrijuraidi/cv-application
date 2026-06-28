import React, { useState } from "react";
import '../styles/EducationItem.css';

export const EducationItem = ({item, onSubmit}) => {
    const [data, setData] = useState({
        id: item.id,
        schoolName: item.schoolName,
        titleOfStudy: item.titleOfStudy,
        dateFrom: item.dateFrom,
        dateTo: item.dateTo
    });
    const [isEditing, setIsEditing] = useState(false);
   
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    } 

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(data);
        setData({...data});
        setIsEditing(false);
    }

    return (
        <div className="education-container">
            <div className="education-edit">
                <h2 className="education-h2">EDUCATION</h2>
                {!isEditing ? <button onClick={() => setIsEditing(true)}>Edit</button> : null}
            </div>
            <form onSubmit={handleSubmit}>
                <label>School Name<input name="schoolName" type="text"  value={data.schoolName} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>Title of Study<input name="titleOfStudy" type="text" value={data.titleOfStudy} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={handleChange} disabled={!isEditing} required/></label>
                {/* <button type="button" onClick={handleCancel}>Cancel</button> */}
                <button className="edu-button" disabled={!isEditing}>Save Education</button>
            </form>
        </div>
    )
}