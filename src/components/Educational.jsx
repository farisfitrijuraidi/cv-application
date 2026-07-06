import '../styles/Educational.css';
import { Icon } from '@mdi/react';
import { mdiClose } from '@mdi/js';

export const Educational = ({onIdChange, educationList, onEducationChange, educationHasSaved, onSave, data}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave('education', true);
        onIdChange();
    }

    return (
        <>
            {educationHasSaved ? (<button onClick={() => onSave('education', false)}>Add New Education</button>) : (
            <div className="education-container">
                <div className="education-edit">
                    <h2 className="education-h2">EDUCATION</h2>
                    {educationList.length > 1 ? (<span className="close-button" onClick={() => onSave('education', true)}><Icon path={mdiClose} size={1} /></span>) : null}
                </div>
                <form onSubmit={handleSubmit}>
                    <label>School Name<input name="schoolName" type="text"  value={data.schoolName} onChange={(e) => onEducationChange(data.id, e)} disabled={educationHasSaved} required/></label>
                    <label>Title of Study<input name="titleOfStudy" type="text" value={data.titleOfStudy} onChange={(e) => onEducationChange(data.id, e)} disabled={educationHasSaved} required/></label>
                    <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={(e) => onEducationChange(data.id, e)} disabled={educationHasSaved} required/></label>
                    <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={(e) => onEducationChange(data.id, e)} disabled={educationHasSaved} required/></label>
                    <button className="edu-button">Save Education</button>
                </form>
            </div>
            )}
        </>
    )
}