import React, { useState } from "react";
import '../styles/EducationItem.css';

export const EducationItem = ({item, onEducationChange}) => {
    const [isEditing, setIsEditing] = useState(false);
   
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    }

    return (
        <div className="education-container">
            <div className="education-edit">
                <h2 className="education-h2">EDUCATION</h2>
                {!isEditing ? <button onClick={() => setIsEditing(true)}>Edit</button> : null}
            </div>
            <form onSubmit={handleSubmit}>
                <label>School Name<input name="schoolName" type="text"  value={item.schoolName} onChange={(e) => onEducationChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>Title of Study<input name="titleOfStudy" type="text" value={item.titleOfStudy} onChange={(e) => onEducationChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>Start Date<input name="dateFrom" type="month" value={item.dateFrom} max={item.dateTo} onChange={(e) => onEducationChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>End Date<input name="dateTo" type="month" value={item.dateTo} min={item.dateFrom} onChange={(e) => onEducationChange(item.id, e)} disabled={!isEditing} required/></label>
                <button className="edu-button" disabled={!isEditing}>Save Education</button>
            </form>
        </div>
    )
}