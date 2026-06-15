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

    const handleCancel = () => {
        setIsEditing(false);
        setData({
            id: item.id,
            companyName: item.companyName,
            positionTitle: item.positionTitle,
            jobResponsibility: item.jobResponsibility,
            dateFrom: item.dateFrom,
            dateTo: item.dateTo
        });
        setCurrentResp('');
    }

    const handleEditing = () => {
        setIsEditing(true);
    }

    const formatCVDate = (dateString) => {
        if (!dateString) return '';
        
        const [year, month] = dateString.split('-');
        const date = new Date(year, month - 1); 
        
        return new Intl.DateTimeFormat('en-GB', {
            month: 'long',
            year: 'numeric'
        }).format(date);
    };

    return (
        <>
            {!isEditing ? (
                <div>
                    <div className="horizontal-line"></div>
                    <p className="experience-companyName">{data.companyName.toUpperCase() + " " + "[" + formatCVDate(data.dateFrom) + " - " + formatCVDate(data.dateTo) +  "]"}</p>
                    <p className="experience-positionTitle">{data.positionTitle}</p>
                    <ul className="experience-ul">
                        {data.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}
                    </ul>
                    <button onClick={handleEditing}>Edit</button>
                </div>
            ) : (
                <>
                    <form onSubmit={handleSubmit}>
                        <label>Company Name<input name="companyName" type="text"  value={data.companyName} onChange={handleChange} required/></label>
                        <label>Position Title<input name="positionTitle" type="text" value={data.positionTitle} onChange={handleChange} required/></label>
                        <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} onChange={handleChange} required/></label>
                        <label>End Date<input name="dateTo" type="month" value={data.dateTo} onChange={handleChange} required/></label>
                        <label className="exp-label">
                            Job Responsibility
                            <div className="experience-resp">
                                <ul>{data.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}</ul>
                                <div className="experience-plusBtn">
                                    <input name="jobResponsibility" type="text" value={currentResp} onChange={handleChange} onKeyDown={handleEnterKey} required={data.jobResponsibility.length === 0}/>
                                    <button onClick={handleNewResp} type="button">+</button>
                                </div>
                            </div>
                        </label>
                        <button type="button" onClick={handleCancel}>Cancel</button>
                        <button className="exp-button">Save Experience</button>
                    </form>
                </>
            )}
        </>
    )
}