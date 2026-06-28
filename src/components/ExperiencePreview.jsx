import React, { useState } from "react";
import '../styles/ExperienceItem.css';

export const ExperiencePreview = ({item}) => {
    const [data, setData] = useState({
        id: item.id,
        companyName: item.companyName,
        positionTitle: item.positionTitle,
        jobResponsibility: item.jobResponsibility,
        dateFrom: item.dateFrom,
        dateTo: item.dateTo
    });
    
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
            <div>
                <div className="horizontal-line"></div>
                <p className="experience-companyName">{data.companyName.toUpperCase() + " " + "[" + formatCVDate(data.dateFrom) + " - " + formatCVDate(data.dateTo) +  "]"}</p>
                <p className="experience-positionTitle">{data.positionTitle}</p>
                <ul className="experience-ul">
                    {data.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}
                </ul>
            </div>
        </>
    )
}