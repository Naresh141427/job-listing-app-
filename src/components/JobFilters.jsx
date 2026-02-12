import React from 'react';
import { useJobContext } from '../context/JobContext';

const JobFilters = () => {
    const { filters, setFilters } = useJobContext();

    const updateLocation = (e) => {
        setFilters({ ...filters, location: e.target.value });
    };

    const updateJobType = (e) => {
        setFilters({ ...filters, type: e.target.value });
    };

    const updateSortOrder = (e) => {
        setFilters({ ...filters, sort: e.target.value });
    }

    return (
        <div className="job-filters">
            <div className="filter-option">
                <label className="filter-label">Location:</label>
                <select value={filters.location} onChange={updateLocation}>
                    <option value="All">All Locations</option>
                    <option value="Remote">Remote</option>
                    <option value="On-site">On-site</option>
                </select>
            </div>
            <div className="filter-option">
                <label className="filter-label">Job Type:</label>
                <select value={filters.type} onChange={updateJobType}>
                    <option value="All">All Types</option>
                    <option value="Internship">Internship</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                </select>
            </div>
            <div className="filter-option">
                <label className="filter-label">Sort By:</label>
                <select value={filters.sort} onChange={updateSortOrder}>
                    <option value="default">Default</option>
                    <option value="asc">A-Z</option>
                    <option value="desc">Z-A</option>
                </select>
            </div>
        </div>
    );
};

export default JobFilters;
