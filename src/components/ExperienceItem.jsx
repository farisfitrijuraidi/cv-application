import React, { useState } from "react";
import '../styles/ExperienceItem.css';

export const ExperienceItem = ({item, onSubmit}) => {
    const [data, setData] = useState({
        id: item.id,
        companyName: item.companyName,
        positionTitle: item.positionTitle,
        jobResponsibility: item.jobResponsibility,
        dateFrom: item.dateFrom,
        dateTo: item.dateTo
    });
    const [isEditing, setIsEditing] = useState(false);
    const [currentResp, setCurrentResp] = useState('');

    const handleChange = (e) => {
        if (e.target.name !== 'jobResponsibility') {
            setData({
            ...data,
            [e.target.name]: e.target.value
            })
        } else {
            setCurrentResp(e.target.value);
        }
    }

    const handleNewResp = () => {
        if (currentResp.trim()) {
            setData({
                ...data,
                jobResponsibility : [...data.jobResponsibility, currentResp]
            })
            setCurrentResp('');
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
        if (currentResp) {
            const localVar = [...data.jobResponsibility, currentResp];
            const localObj = {
                ...data,
                jobResponsibility : localVar
            }
            onSubmit(localObj);
            setData({...localObj});
            setIsEditing(false);
            setCurrentResp('');
        } else {
            onSubmit(data);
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
                <label>Company Name<input name="companyName" type="text"  value={data.companyName} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>Position Title<input name="positionTitle" type="text" value={data.positionTitle} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={handleChange} disabled={!isEditing} required/></label>
                <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={handleChange} disabled={!isEditing} required/></label>
                <label className="exp-label">
                    Job Responsibility
                    <div className="experience-resp">
                        <ul className="experience-ul">{data.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}</ul>
                        <div className="experience-plusBtn">
                            <input name="jobResponsibility" type="text" value={currentResp} onChange={handleChange} onKeyDown={handleEnterKey} disabled={!isEditing} required={data.jobResponsibility.length === 0}/>
                            <button onClick={handleNewResp} disabled={!isEditing} type="button">+</button>
                        </div>
                    </div>
                </label>
                {/* <button type="button" onClick={handleCancel}>Cancel</button> */}
                <button className="exp-button" disabled={!isEditing}>Save Experience</button>
            </form>
        </div>
    )
}