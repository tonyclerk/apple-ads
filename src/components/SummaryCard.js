import React from 'react';

function SummaryCard({ title, value, stats, statsColor
 }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 m-2 w-40">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
      {stats && (
        <p className={`text-sm font-semibold`}
           style={{ color: statsColor }}>
          {stats}
        </p>
      )}
    </div>
  );
}

export default SummaryCard;