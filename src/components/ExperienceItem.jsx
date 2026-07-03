import React, { useState } from "react";
import '../styles/ExperienceItem.css';

export const ExperienceItem = ({item, onSubmit, onLocalObj, onExperienceItemChange, onRespItemChange, onJobRespItemChange, currentItemResp}) => {
    const [isEditing, setIsEditing] = useState(false);

    const handleNewResp = () => {
        if (currentItemResp.trim()) {
            onJobRespItemChange();
            onRespItemChange();
        }
    }

    const handleEnterKey = (e) => {
        if(e.key === 'Enter') {
            e.preventDefault();
            handleNewResp();
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentItemResp) {
            const localVar = [...item.jobResponsibility, currentItemResp];
            const localObj = {
                ...item,
                jobResponsibility : localVar
            }
            onSubmit(localObj);
            onLocalObj({...localObj});
            setIsEditing(false);
            onRespItemChange();
        } else {
            onSubmit(item);
            setIsEditing(false);
        }
    }

    return (
        <div className="experience-container">
            <div className="experience-edit">
                <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
                {!isEditing ? <button onClick={() => setIsEditing(true)}>Edit</button> : null}
            </div>
            <form onSubmit={handleSubmit}>
                <label>Company Name<input name="companyName" type="text"  value={item.companyName} onChange={onExperienceItemChange} disabled={!isEditing} required/></label>
                <label>Position Title<input name="positionTitle" type="text" value={item.positionTitle} onChange={onExperienceItemChange} disabled={!isEditing} required/></label>
                <label>Start Date<input name="dateFrom" type="month" value={item.dateFrom} max={item.dateTo} onChange={onExperienceItemChange} disabled={!isEditing} required/></label>
                <label>End Date<input name="dateTo" type="month" value={item.dateTo} min={item.dateFrom} onChange={onExperienceItemChange} disabled={!isEditing} required/></label>
                <label className="exp-label">
                    Job Responsibility
                    <div className="experience-resp">
                        <ul className="experience-ul">{item.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}</ul>
                        <div className="experience-plusBtn">
                            <input name="jobResponsibility" type="text" value={currentItemResp} onChange={onExperienceItemChange} onKeyDown={handleEnterKey} disabled={!isEditing} required={item.jobResponsibility.length === 0}/>
                            <button onClick={handleNewResp} disabled={!isEditing} type="button">+</button>
                        </div>
                    </div>
                </label>
                <button className="exp-button" disabled={!isEditing}>Save Experience</button>
            </form>
        </div>
    )
}