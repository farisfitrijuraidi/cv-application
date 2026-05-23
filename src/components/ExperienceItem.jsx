import React, { useState } from "react";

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

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(data);
        setIsEditing(false);
    }

    return (
        <>
            {!isEditing ? (
                <div>
                    <p>{data.companyName}</p>
                    <p>{data.positionTitle}</p>
                    <p>{data.jobResponsibility}</p>
                    <p>{data.dateFrom}</p>
                    <p>{data.dateTo}</p>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <input name="companyName" type="text" placeholder="Company Name" value={data.companyName} onChange={handleChange}/>
                    <input name="positionTitle" type="text" placeholder="Position Title" value={data.positionTitle} onChange={handleChange}/>
                    <textarea name="jobResponsibility" placeholder="Position Title" rows="5" cols="33" value={data.jobResponsibility} onChange={handleChange}/>
                    <input name="dateFrom" type="date" placeholder="Date From" value={data.dateFrom} onChange={handleChange}/>
                    <input name="dateTo" type="date" value={data.dateTo} onChange={handleChange}/>
                    <button>Submit</button>
                </form>
            )}
        </>
    )
}