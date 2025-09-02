
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { School } from '../types';

interface SchoolContextType {
  schools: School[];
  addSchool: (school: Omit<School, 'id'>) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

const initialSchools: School[] = [
  {
    id: 1,
    name: "Springfield Elementary",
    address: "123 Main Street",
    city: "Springfield",
    state: "IL",
    contact: "555-1234",
    image: "https://picsum.photos/seed/school1/400/300",
    email_id: "contact@springfieldelementary.edu"
  },
  {
    id: 2,
    name: "Northridge High School",
    address: "456 Oak Avenue",
    city: "Northridge",
    state: "CA",
    contact: "555-5678",
    image: "https://picsum.photos/seed/school2/400/300",
    email_id: "info@northridgehigh.org"
  },
  {
    id: 3,
    name: "Lakeside Middle School",
    address: "789 Pine Lane",
    city: "Lakeside",
    state: "FL",
    contact: "555-9012",
    image: "https://picsum.photos/seed/school3/400/300",
    email_id: "admin@lakesidemiddle.com"
  },
  {
    id: 4,
    name: "Metropolis Institute of Technology",
    address: "101 Super-Hero Way",
    city: "Metropolis",
    state: "NY",
    contact: "555-3456",
    image: "https://picsum.photos/seed/school4/400/300",
    email_id: "admissions@mit.tech"
  }
];

const getInitialSchools = (): School[] => {
  try {
    const storedSchools = localStorage.getItem('schools');
    if (storedSchools) {
      return JSON.parse(storedSchools);
    }
  } catch (error) {
    console.error("Could not parse schools from localStorage", error);
  }
  // If nothing in localStorage or it's invalid, use initial data
  // and store it for next time.
  localStorage.setItem('schools', JSON.stringify(initialSchools));
  return initialSchools;
};


export const SchoolProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [schools, setSchools] = useState<School[]>(getInitialSchools);

  const addSchool = useCallback((school: Omit<School, 'id'>) => {
    setSchools(prevSchools => {
      const newSchool = {
        ...school,
        id: prevSchools.length > 0 ? Math.max(...prevSchools.map(s => s.id)) + 1 : 1,
      };
      const updatedSchools = [...prevSchools, newSchool];
      try {
        localStorage.setItem('schools', JSON.stringify(updatedSchools));
      } catch (error) {
        console.error("Could not save schools to localStorage", error);
      }
      return updatedSchools;
    });
  }, []);

  return (
    <SchoolContext.Provider value={{ schools, addSchool }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchools = (): SchoolContextType => {
  const context = useContext(SchoolContext);
  if (context === undefined) {
    throw new Error('useSchools must be used within a SchoolProvider');
  }
  return context;
};
