import React from 'react';

const Shimmer = () => {
	return (
		<div className="bg-white p-4 rounded-lg shadow-md animate-pulse w-80">
      <div className="h-40 bg-gray-300 rounded mb-4"></div>
      <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded mb-2 w-1/2"></div>
      <div className="h-4 bg-gray-300 rounded w-1/3"></div>
    </div>
	);
};

export default Shimmer;