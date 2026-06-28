import React, { useState } from "react";
import '../styles/Experience.css';
import { Icon } from '@mdi/react';
import { mdiClose } from '@mdi/js';

export const Experience = ({onAddExperience, experienceHasSaved, onSave}) => {
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        companyName: '',
        positionTitle: '',
        jobResponsibility: [],
        dateFrom: '',
        dateTo: ''
    }); 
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
            };
            onAddExperience(localObj);
            onSave('experience', true);
            setData({
                id: crypto.randomUUID(),
                companyName: '',
                positionTitle: '',
                jobResponsibility: [],
                dateFrom: '',
                dateTo: ''
            });
            setCurrentResp('');
        } else {
            onAddExperience(data);
            onSave('experience', true);
            setData({
                id: crypto.randomUUID(),
                companyName: '',
                positionTitle: '',
                jobResponsibility: [],
                dateFrom: '',
                dateTo: ''
            });
            setCurrentResp('');
        }
    }

    return (
        <>
            {experienceHasSaved ? (<button onClick={() => onSave('experience', false)}>Add New Experience</button>) : (
            <div className="experience-container">
                <div className="experience-edit">
                    <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
                    <span className="close-button" onClick={() => onSave('experience', true)}><Icon path={mdiClose} size={1} /></span>
                </div>
                <form onSubmit={handleSubmit}>
                    <label>Company Name<input name="companyName" type="text"  value={data.companyName} onChange={handleChange}  required/></label>
                    <label>Position Title<input name="positionTitle" type="text" value={data.positionTitle} onChange={handleChange}  required/></label>
                    <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={handleChange}  required/></label>
                    <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={handleChange}  required/></label>
                    <label className="exp-label">
                        Job Responsibility
                        <div className="experience-resp">
                            <ul className="experience-ul">{data.jobResponsibility.map((item, index) => <li key={index}>{item}</li>)}</ul>
                            <div className="experience-plusBtn">
                                <input name="jobResponsibility" type="text" value={currentResp} onChange={handleChange} onKeyDown={handleEnterKey}  required={data.jobResponsibility.length === 0}/>
                                <button onClick={handleNewResp} type="button">+</button>
                            </div>
                        </div>
                    </label>
                    <button className="exp-button" >Save Experience</button>
                </form>
            </div>
            )}
        </>
    )
}