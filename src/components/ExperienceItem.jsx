import React, { useState } from "react";
import '../styles/ExperienceItem.css';

export const ExperienceItem = ({item, onExperienceItemChange, onJobRespItemChange}) => {
    const [isEditing, setIsEditing] = useState(false);
    
    const handleEnterKey = (e) => {
        if(e.key === 'Enter') {
            e.preventDefault();
            onJobRespItemChange(item.id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
        onJobRespItemChange(item.id);
    }

    return (
        <div className="experience-container">
            <div className="experience-edit">
                <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
                {!isEditing ? <button onClick={() => setIsEditing(true)}>Edit</button> : null}
            </div>
            <form onSubmit={handleSubmit}>
                <label>Company Name<input name="companyName" type="text"  value={item.companyName} onChange={(e) => onExperienceItemChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>Position Title<input name="positionTitle" type="text" value={item.positionTitle} onChange={(e) => onExperienceItemChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>Start Date<input name="dateFrom" type="month" value={item.dateFrom} max={item.dateTo} onChange={(e) => onExperienceItemChange(item.id, e)} disabled={!isEditing} required/></label>
                <label>End Date<input name="dateTo" type="month" value={item.dateTo} min={item.dateFrom} onChange={(e) => onExperienceItemChange(item.id, e)} disabled={!isEditing} required/></label>
                <label className="exp-label">
                    Job Responsibility
                    <div className="experience-resp">
                        <ul className="experience-ul">{item.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}</ul>
                        <div className="experience-plusBtn">
                            <input name="jobResponsibility" type="text" value={item.tempResp || ''} onChange={(e) => onExperienceItemChange(item.id, e)} onKeyDown={handleEnterKey} disabled={!isEditing} required={item.jobResponsibility.length === 0}/>
                            <button onClick={() => onJobRespItemChange(item.id)} disabled={!isEditing} type="button">+</button>
                        </div>
                    </div>
                </label>
                <button className="exp-button" disabled={!isEditing}>Save Experience</button>
            </form>
        </div>
    )
}