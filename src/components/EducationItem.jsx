import React, { useState } from "react";

export const EducationItem = ({item, onSubmit}) => {
    const [isNewEducation, setIsNewEducation] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [data, setData] = useState({
        id: crypto.randomUUID(),
        schoolName: item.schoolName,
        titleOfStudy: item.titleOfStudy,
        dateofStudy: item.dateofStudy
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(data);
        setIsEditing(false);
    }

    return (
        <>
            {!isEditing ? (
            <div>
                <p>{data.schoolName}</p>
                <p>{data.titleOfStudy}</p>
                <p>{data.dateofStudy}</p>
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button onClick={() => setIsNewEducation(true)}>Add More Education</button>
            </div>
        ) : (
            <form onSubmit={handleSubmit}>
                <input name="schoolName" type="text" placeholder="School Name" value={data.schoolName} onChange={handleChange}/>
                <input name="titleOfStudy" type="text" placeholder="Title of Study" value={data.titleOfStudy} onChange={handleChange}/>
                <input name="dateofStudy" type="date" value={data.dateofStudy} onChange={handleChange}/>
                <button>Submit</button>
            </form>
            )
        }
        </>
    )
}