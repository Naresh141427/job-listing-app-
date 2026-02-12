import React from 'react';

const JobItem = ({ job, searchTerm }) => {

    const highlightMatches = (text, highlight) => {
        if (!highlight) return text;
        const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
        return parts.map((part, index) =>
            part.toLowerCase() === highlight.toLowerCase() ? <span key={index} className="highlight">{part}</span> : part
        );
    };

    return (
        <div className="job-details-card">
            <div className="job-header">
                <h3>{highlightMatches(job.title, searchTerm)}</h3>
                <span className={`badge ${job.type === 'Internship' ? 'badge-intern' : 'badge-fulltime'}`}>
                    {job.type}
                </span>
            </div>
            <div className="job-info">
                <p className="company">{job.company}</p>
                <p className="location">📍 {job.location}</p>
            </div>
            <button className="start-application-button">Apply Now</button>
        </div>
    );
};

export default JobItem;
