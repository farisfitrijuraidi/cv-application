import React, { useState } from "react";
import { ExperienceItem } from './ExperienceItem.jsx';
import '../styles/Experience.css';

export const Experience = ({updateExperience, onAddExperience}) => {
    const [isSubmit, setIsSubmit] = useState(false); //stay
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        companyName: '',
        positionTitle: '',
        jobResponsibility: [],
        dateFrom: '',
        dateTo: ''
    }); //stay
    const [currentResp, setCurrentResp] = useState(''); //stay

    const handleChange = (e) => {
        if (e.target.name !== 'jobResponsibility') {
            setData({
            ...data,
            [e.target.name]: e.target.value
            })
        } else {
            setCurrentResp(e.target.value);
        }
    } //stay

    const handleNewResp = () => {
        if (currentResp.trim()) {
            setData({
                ...data,
                jobResponsibility : [...data.jobResponsibility, currentResp]
            })
            setCurrentResp('');
        }
    } //stay

    const handleEnterKey = (e) => {
        if(e.key === 'Enter') {
            e.preventDefault();
            handleNewResp();
        }
    } //stay

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentResp) {
            const localVar = [...data.jobResponsibility, currentResp];
            const localObj = {
                ...data,
                jobResponsibility : localVar
            };
            onAddExperience(localObj);
            setData({
                id: crypto.randomUUID(),
                companyName: '',
                positionTitle: '',
                jobResponsibility: [],
                dateFrom: '',
                dateTo: ''
            });
            setIsSubmit(true);
            setCurrentResp('');
        } else {
            onAddExperience(data);
            setData({
                id: crypto.randomUUID(),
                companyName: '',
                positionTitle: '',
                jobResponsibility: [],
                dateFrom: '',
                dateTo: ''
            });
            setIsSubmit(true);
        }
    } //move

    return (
        <div className="experience-container">
            <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
            {/* {experienceList.map((item, index) => 
                <ExperienceItem key={index} item={item} onSubmit={updateExperience}/>    
            )} */}
            {!isSubmit ? (
                    <form onSubmit={handleSubmit}>
                        <label>Company Name<input name="companyName" type="text"  value={data.companyName} onChange={handleChange} required/></label>
                        <label>Position Title<input name="positionTitle" type="text" value={data.positionTitle} onChange={handleChange} required/></label>
                        <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={handleChange} required/></label>
                        <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={handleChange} required/></label>
                        <label className="exp-label">
                            Job Responsibility
                            <div className="experience-resp">
                                <ul className="experience-ul">{data.jobResponsibility.map((item, index) => <li key={index}>{item}</li>)}</ul>
                                <div className="experience-plusBtn">
                                    <input name="jobResponsibility" type="text" value={currentResp} onChange={handleChange} onKeyDown={handleEnterKey} required={data.jobResponsibility.length === 0}/>
                                    <button onClick={handleNewResp} type="button">+</button>
                                </div>
                            </div>
                        </label>
                        <button className="exp-button">Save Experience</button>
                    </form>
                ) : (<button onClick={() => setIsSubmit(false)}>Add New Experience</button>)
            }
        </div>
    )
}