// components/ui/ChartCard.tsx
import { bentoTheme } from "@/theme/bentoTheme";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  height?: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  children,
  height,
  actionButton,
}) => (
  <section
    className="rounded-xl border bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 mb-8"
    style={{
      borderColor: bentoTheme.colors.borderSubtle,
      boxShadow: bentoTheme.shadows.card,
    }}
  >
    <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-start justify-between">
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {actionButton && (
        <button
          onClick={actionButton.onClick}
          className="px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
          aria-label={actionButton.label}
        >
          {actionButton.label}
        </button>
      )}
    </div>
    <div style={{ height: height || 'auto' }} className="overflow-auto">
      <div className="p-6">
        {children}
      </div>
    </div>
  </section>
);
