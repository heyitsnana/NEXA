type Props = {
  progress: number;
};

export default function ProgressBar({ progress }: Props) {
  return (
    <div className="w-full bg-gray-700 rounded-full h-3">
      <div
        className="bg-purple-600 h-3 rounded-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}