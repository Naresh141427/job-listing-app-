import React, { createContext, useState, useMemo, useContext } from 'react';
import { jobs } from '../data/jobs';

const JobContext = createContext();

export const useJobContext = () => useContext(JobContext);

export const JobProvider = ({ children }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        location: 'All',
        type: 'All',
        sort: 'default'
    });

    const filteredJobs = useMemo(() => {
        let result = jobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesLocation = filters.location === 'All' || job.location === filters.location;
            const matchesType = filters.type === 'All' || job.type === filters.type;
            return matchesSearch && matchesLocation && matchesType;
        });

        if (filters.sort === 'asc') {
            result.sort((a, b) => a.title.localeCompare(b.title));
        } else if (filters.sort === 'desc') {
            result.sort((a, b) => b.title.localeCompare(a.title));
        }

        return result;
    }, [searchTerm, filters]);

    const value = {
        jobs: filteredJobs,
        searchTerm,
        setSearchTerm,
        filters,
        setFilters
    };

    return (
        <JobContext.Provider value={value}>
            {children}
        </JobContext.Provider>
    );
};
