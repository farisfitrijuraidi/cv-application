import '../styles/EducationItem.css';

export const EducationPreview = ({item}) => {    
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
            <div className='edu-preview-container'>
                <h2 className="education-h2">EDUCATION</h2>
                <div className="horizontal-line"></div>
                <p className="education-schoolName">{item.schoolName.toUpperCase() + " " + "[" + formatCVDate(item.dateFrom) + " - " + formatCVDate(item.dateTo) +  "]"}</p>
                <p className="education-titleOfStudy">{item.positionTitle}</p>
            </div>
        </>
    )
}