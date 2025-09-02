import React from 'react';
import { School } from '../types';

interface SchoolCardProps {
  school: School;
}

const SchoolCard: React.FC<SchoolCardProps> = ({ school }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:border-accent-teal group">
      <div className="relative">
        <img className="w-full h-48 object-cover" src={school.image} alt={school.name} />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-100 truncate">{school.name}</h3>
        <p className="text-sm text-gray-400 mt-2">{school.address}</p>
        <p className="text-sm text-gray-500 mt-1">{school.city}</p>
      </div>
    </div>
  );
};

export default SchoolCard;