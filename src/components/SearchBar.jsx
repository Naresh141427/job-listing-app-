import React from 'react';
import { useJobContext } from '../context/JobContext';

const SearchBar = () => {
    const { searchTerm, setSearchTerm } = useJobContext();

    return (
        <div className="search-input-wrapper">
            <input
                type="text"
                placeholder="Search jobs by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;
