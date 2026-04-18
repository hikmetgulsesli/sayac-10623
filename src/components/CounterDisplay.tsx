interface CounterDisplayProps {
  value: number;
}

export function CounterDisplay({ value }: CounterDisplayProps) {
  const formatDate = () => {
    return new Date().toLocaleString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'long',
    });
  };

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-12">
      {/* Metadata Label */}
      <div className="text-center">
        <h2 className="font-headline text-[1.75rem] font-medium text-on-surface tracking-tight mb-2">
          Genel Sayaç
        </h2>
        <p className="font-label text-sm text-on-surface-variant">
          Son güncelleme: {formatDate()}
        </p>
      </div>

      {/* Monolithic Counter Value */}
      <div className="relative group cursor-default">
        {/* Ambient glow behind the number */}
        <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full group-hover:bg-primary/20 transition-all duration-700"></div>
        <h1 className="relative font-headline text-[8rem] md:text-[12rem] font-bold text-primary leading-none tracking-[-0.04em] select-none text-center tabular-nums transition-all duration-300">
          {value}
        </h1>
      </div>
    </div>
  );
}
