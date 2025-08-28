import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className="rounded-lg shadow-md p-4 bg-white transform transition hover:shadow-lg hover:-translate-y-1">
            <div className="text-4xl mb-4 flex justify-center">{icon}</div>
            <h3 className="text-lg font-bold text-center mb-2">{title}</h3>
            <p className="text-sm text-gray-500 text-center">{description}</p>
        </div>
    );
};

export default FeatureCard;