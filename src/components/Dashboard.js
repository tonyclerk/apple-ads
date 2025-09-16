import React from 'react';
import { motion } from 'framer-motion';
import WorldMap from './WorldMap';
import TrendChart from './TrendChart';
import TopList from './TopList';
import BiggestChanges from './BiggestChanges';
import SummaryCard from './SummaryCard';

function Dashboard() {
    const data = [
  { label: 'Discovery', value: 500 },
  { label: 'Competitor', value: 300 },
  { label: 'today lab', value: -200 },
  { label: 'branding', value: -150 },
];
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-5xl mx-auto">
        <div className="font-bold mb-4 marginleft-10 px-4"> Total Summary </div>
    <div className="flex mb-6">
        <SummaryCard title="Conversions ROAS:" value= "0.00%" stats= "0%" statsColor="#8B8B8B" />
        <SummaryCard title="Conversions ROAS:" value= "$6,109.89" stats= "+27.42%" statsColor= "#4CCE00" />
        <SummaryCard title="Conversions ROAS:" value="0.00%" stats= "0%" statsColor="#8B8B8B"/>
        <SummaryCard title="Conversions ROAS:" value="$2,101" stats= "0%" statsColor="#FF7300" />
        <SummaryCard title="Conversions ROAS:" value="$2.91" stats= "0%" statsColor="#FF7300" />
        <SummaryCard title="Conversions ROAS:" value="0" stats= "0%" statsColor="#8B8B8B" />
        <SummaryCard title="Conversions ROAS:" value="0.00%" stats= "0%" statsColor="#8B8B8B" />

    </div>
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
        <div className="p-2 ">
      <div className="font-bold mb-4 marginleft-10 px-4 "> Storefronts </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">spend</h2>

        <WorldMap />
      </div>
      </div>
      <div className="p-2 ">
      <div className="font-bold mb-4 marginleft-10 px-4 "> Trends </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">Trends</h2>
        <TrendChart />
      </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">Top List</h2>
        <TopList />
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">Biggest Changes</h2>
        <BiggestChanges data={data} />
      </div>
    </motion.div>
    </div>
  );
}

export default Dashboard;
