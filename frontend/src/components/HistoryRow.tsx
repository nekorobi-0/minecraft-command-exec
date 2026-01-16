import type { HistoryItem } from '../types';

interface HistoryRowProps {
  item: HistoryItem;
}

const HistoryRow = ({ item }: HistoryRowProps) => {
  const formatDate = (date: Date) => {
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${mm}/${dd} ${hh}:${min}`;
  };

  return (
    <div
      className="flex items-center justify-between p-3 hover:bg-cyber-primary/10 border-b border-cyber-primary/10 last:border-0 transition-colors group cursor-default"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
          <img src={item.avater_url} width={30} height={30} alt={item.discord_id} className="object-cover w-full h-full" />
        </div>

        <span className="font-mono text-cyber-text group-hover:text-white transition-colors">
          {item.userName}
        </span>
      </div>
      <span className="font-mono text-sm text-cyber-primary/60 group-hover:text-cyber-primary transition-colors">
        {formatDate(new Date(item.timestamp))}
      </span>
    </div>
  );
};

export default HistoryRow;
