interface ChartLoadingStateProps {
  height?: string;
}

export const ChartLoadingState: React.FC<ChartLoadingStateProps> = ({ height = '400px' }) => (
  <div
    style={{ height }}
    className="relative overflow-hidden bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-lg"
  >
    <div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white dark:via-gray-500 to-transparent opacity-30"
      style={{
        animation: 'shimmer 2s infinite',
      }}
    />
    <style jsx>{`
      @keyframes shimmer {
        0% {
          transform: translateX(-100%);
        }
        100% {
          transform: translateX(100%);
        }
      }
    `}</style>
  </div>
);
