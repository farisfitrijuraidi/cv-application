import '../styles/ExperienceItem.css';

export const ExperiencePreview = ({item}) => {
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
            <div className='exp-preview-container'>
                <h2 className="experience-h2">PROFESSIONAL EXPERIENCE</h2>
                <div className="horizontal-line"></div>
                <p className="experience-companyName">{item.companyName.toUpperCase() + " " + "[" + formatCVDate(item.dateFrom) + " - " + formatCVDate(item.dateTo) +  "]"}</p>
                <p className="experience-positionTitle">{item.positionTitle}</p>
                <ul className="experience-ul">
                    {item.jobResponsibility.map((obj, index) => <li key={index}>{obj}</li>)}
                </ul>
            </div>
        </>
    )
}