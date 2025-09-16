import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTable } from 'react-table';
import Taskbar from './Taskbar';

function TopList() {
    const [activeTab, setActiveTab] = useState('Campaigns');
  const { topList } = useSelector((state) => state.dashboard.data);

  const data = React.useMemo(() => topList || [], [topList]);

  const columns = React.useMemo(() => [
    { Header: 'Campaigns', accessor: 'name' },
    { Header: 'Spend', accessor: 'spend' },
    { Header: 'Installs', accessor: 'installs' },
    { Header: 'Conversion', accessor: 'conversion' },
  ], []);

  const tableInstance = useTable({ columns, data });

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = tableInstance;

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-full max-w-5xl mx-auto">
      <Taskbar activeTab={activeTab} onTabClick={setActiveTab} />

      {/* Content area */}
      <div className="mt-4">
        {activeTab === 'Campaigns' && <p>Campaigns content</p>}
        {activeTab === 'Ad Groups' && <p>Ad Groups content</p>}
        {activeTab === 'Keywords' && <p>Keywords content</p>}
        {activeTab === 'Ads' && <p>Ads content</p>}
      </div>
    <table {...getTableProps()} className="table-auto w-full text-left border border-gray-200">
      <thead>
        {headerGroups.map(headerGroup => (
          <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
            {headerGroup.headers.map(column => (
              <th {...column.getHeaderProps()} key={column.id} className="border p-2 bg-gray-100">{column.render('Header')}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {rows.map(row => {
          prepareRow(row);
          return (
            <tr {...row.getRowProps()} key={row.id}>
              {row.cells.map(cell => (
                <td {...cell.getCellProps()} key={cell.column.id} className="border p-2">{cell.render('Cell')}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
    </div>
  );
}

export default TopList;
