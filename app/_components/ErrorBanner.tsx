interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorBanner({ message, onRetry }: Props) {
  return (
    <div className="mb-4 p-3 bg-red-950 border border-red-800 rounded-lg flex justify-between items-center text-sm text-red-300">
      <span>{message}</span>
      <button onClick={onRetry} className="text-xs underline hover:text-red-100 ml-4 shrink-0">
        Tentar novamente
      </button>
    </div>
  );
}
