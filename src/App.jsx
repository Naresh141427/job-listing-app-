import { JobProvider, useJobContext } from './context/JobContext'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import JobFilters from './components/JobFilters'
import JobItem from './components/JobItem'
import './App.css'

const JobDashboard = () => {
  const { jobs, searchTerm } = useJobContext();

  return (
    <div className="main-layout">
      <Header />
      <div className="search-and-filters">
        <SearchBar />
        <JobFilters />
      </div>

      <div className="available-jobs-list">
        {jobs.length > 0 ? (
          jobs.map(job => (
            <div key={job.id} className="job-item-wrapper">
              <JobItem job={job} searchTerm={searchTerm} />
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <JobProvider>
      <JobDashboard />
    </JobProvider>
  )
}

export default App
