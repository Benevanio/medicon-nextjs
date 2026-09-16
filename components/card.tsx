import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function Card({ children, className = '', title, subtitle }: CardProps) {
  return (
    <div className={cn('bg-white border border-slate-200 rounded-xl shadow-sm', className)}>
      {title && (
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down';
  icon?: React.ReactNode;
  color?: string;
}

export function KPICard({ title, value, change, trend, icon, color }: KPICardProps) {
  return (
    <Card className="p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{value}</p>
          {change && (
            <p className={`text-xs font-medium mt-2 ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
              {change}
            </p>
          )}
        </div>
        {icon && <div className={cn('text-3xl', color)}>{icon}</div>}
      </div>
    </Card>
  );
}
