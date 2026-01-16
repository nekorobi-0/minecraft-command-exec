import { History } from 'lucide-react';
import CyberPanel from './CyberPanel';
import HistoryRow from './HistoryRow';
import type { HistoryItem } from '../types';
import { useEffect, useState } from 'react';

const HistoryViewer = () => {
  const [historyData, setHistoryData] = useState<HistoryItem[]>([])
  useEffect(() => {
    fetch('/api/getRebootHistory')
      .then(response => response.json())
      .then(data => {
        setHistoryData(Object.values(data));
        console.log(Object.values(data));
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }, [])
  // Mock Data

  return (
    <CyberPanel className="flex flex-col h-full min-h-[400px]">
      {/* Header */}
      <div className="flex items-center gap-2 p-4 border-b border-cyber-primary/20 bg-cyber-primary/5">
        <History className="text-cyber-primary" size={20} />
        <h2 className="text-cyber-primary font-cyber tracking-widest text-lg">HISTORY</h2>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {historyData.map((item) => (
          <HistoryRow key={item.id} item={item} />
        ))}
      </div>
    </CyberPanel>
  );
};

export default HistoryViewer;
