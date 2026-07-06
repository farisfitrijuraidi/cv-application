import '../styles/Experience.css';
import { Icon } from '@mdi/react';
import { mdiClose } from '@mdi/js';

export const Experience = ({experienceHasSaved, experienceList, onIdChange, onSave, onExperienceChange, data, onJobRespChange}) => {
    const handleEnterKey = (e) => {
        if(e.key === 'Enter') {
            e.preventDefault();
            onJobRespChange(data.id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave('experience', true);
        onJobRespChange(data.id);
        onIdChange();
    };

    return (
        <>
            {experienceHasSaved ? (<button onClick={() => onSave('experience', false)}>Add New Experience</button>) : (
            <div className="experience-container">
                <div className="experience-edit">
                    <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
                    {experienceList.length > 1 ? (<span className="close-button" onClick={() => onSave('experience', true)}><Icon path={mdiClose} size={1} /></span>) : null}
                </div>
                <form onSubmit={handleSubmit}>
                    <label>Company Name<input name="companyName" type="text"  value={data.companyName} onChange={(e) => onExperienceChange(data.id, e)} required/></label>
                    <label>Position Title<input name="positionTitle" type="text" value={data.positionTitle} onChange={(e) => onExperienceChange(data.id, e)} required/></label>
                    <label>Start Date<input name="dateFrom" type="month" value={data.dateFrom} max={data.dateTo} onChange={(e) => onExperienceChange(data.id, e)} required/></label>
                    <label>End Date<input name="dateTo" type="month" value={data.dateTo} min={data.dateFrom} onChange={(e) => onExperienceChange(data.id, e)} required/></label>
                    <label className="exp-label">
                        Job Responsibility
                        <div className="experience-resp">
                            <ul className="experience-ul">{data.jobResponsibility.map((item, index) => <li key={index}>{item}</li>)}</ul>
                            <div className="experience-plusBtn">
                                <input name="jobResponsibility" type="text" value={data.tempResp || ''} onChange={(e) => onExperienceChange(data.id, e)} onKeyDown={handleEnterKey} required={data.jobResponsibility.length === 0}/>
                                <button onClick={() => onJobRespChange(data.id)} type="button">+</button>
                            </div>
                        </div>
                    </label>
                    <button className="exp-button">Save Experience</button>
                </form>
            </div>
            )}
        </>
    )
}