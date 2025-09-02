import React, { useState, useMemo } from 'react';
import { useSchools } from '../contexts/SchoolContext';
import SchoolCard from '../components/SchoolCard';
import { Link } from 'react-router-dom';

const ShowSchools: React.FC = () => {
  const { schools } = useSchools();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchools = useMemo(() => {
    if (!searchQuery) {
      return schools;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return schools.filter(school =>
      school.name.toLowerCase().includes(lowercasedQuery) ||
      school.city.toLowerCase().includes(lowercasedQuery) ||
      school.state.toLowerCase().includes(lowercasedQuery)
    );
  }, [schools, searchQuery]);

  const searchInputClass = "block w-full max-w-lg mx-auto px-4 py-3 text-lg text-gray-100 bg-gray-900 border-2 border-gray-700 rounded-full focus:border-accent-teal focus:ring-accent-teal focus:outline-none transition duration-300";

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-green mb-6 tracking-tight text-center">
        Our Schools
      </h1>
      <div className="mb-10">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, city, or state..."
          className={searchInputClass}
          aria-label="Search for a school"
        />
      </div>

      {filteredSchools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {filteredSchools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <div className="text-center bg-gray-900 border border-gray-800 p-12 rounded-lg shadow-lg">
          {schools.length > 0 ? (
             <>
              <h2 className="text-xl font-medium text-gray-200">No schools match your search.</h2>
              <p className="mt-2 text-gray-400">Try a different search term to find a school.</p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-medium text-gray-200">No schools found.</h2>
              <p className="mt-2 text-gray-400">Get started by adding a new school to the directory.</p>
              <Link 
                to="/add" 
                className="mt-6 inline-flex items-center px-8 py-3 border border-transparent text-base font-bold rounded-md shadow-sm text-black bg-gradient-to-r from-accent-teal to-accent-green hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-teal focus:ring-offset-black transition-opacity"
              >
                Add a School
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ShowSchools;