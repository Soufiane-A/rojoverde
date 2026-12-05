import { CheckCircle2, Clock3, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AvailabilityStatus } from '../types';

interface StatusIndicatorProps {
  status: AvailabilityStatus;
  compact?: boolean;
}

export function StatusIndicator({ status, compact = false }: StatusIndicatorProps) {
  const { t } = useApp();

  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#087A42]">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{compact ? (t.statusLabels.confirmed) : t.statusLabels.confirmed}</span>
      </span>
    );
  }

  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A5A00]">
        <Clock3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{t.statusLabels.pending}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D62832]">
      <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{t.statusLabels.unavailable}</span>
    </span>
  );
}
