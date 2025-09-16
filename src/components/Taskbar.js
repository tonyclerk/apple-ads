import React from 'react';

function Taskbar({ activeTab, onTabClick }) {
  const tabs = ['Campaigns', 'Ad Groups', 'Keywords', 'Ads'];

  return (
    <div className="flex space-x-4 bg-gray-100 p-2 rounded-lg shadow-inner">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabClick(tab)}
          className={`px-2 py-2 rounded-lg font-medium transition-colors ${
            activeTab === tab
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default Taskbar;
