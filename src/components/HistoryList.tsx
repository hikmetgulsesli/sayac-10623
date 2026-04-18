import { useHistory } from '../hooks/useHistory';

interface HistoryListProps {
  compact?: boolean;
}

export function HistoryList({ compact = false }: HistoryListProps) {
  const { history, clearHistory } = useHistory();

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
    });
  };

  const getActionLabel = (action: string, amount?: number) => {
    switch (action) {
      case 'increment':
        return '+1 Artırıldı';
      case 'decrement':
        return '-1 Azaltıldı';
      case 'reset':
        return 'Sıfırlandı';
      case 'add':
        return `+${amount} Eklendi`;
      default:
        return action;
    }
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-8 text-on-surface-variant">
        <span className="material-symbols-outlined text-4xl mb-2">history</span>
        <p>Henüz geçmiş kaydı yok</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-headline text-lg font-medium text-on-surface">Son İşlemler</h3>
        {!compact && (
          <button
            onClick={clearHistory}
            className="text-error hover:text-error-container transition-colors text-sm"
          >
            Temizle
          </button>
        )}
      </div>
      <div className={`space-y-2 ${compact ? 'max-h-48 overflow-y-auto' : ''}`}>
        {history.map((entry) => (
          <div
            key={entry.id}
            className="flex justify-between items-center p-3 bg-surface-container-high rounded-lg"
          >
            <div className="flex flex-col">
              <span className="text-on-surface font-medium">{getActionLabel(entry.action, entry.amount)}</span>
              <span className="text-on-surface-variant text-xs">{formatTime(entry.timestamp)}</span>
            </div>
            <span className="text-primary font-bold text-lg">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
