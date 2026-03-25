export default function StudyItem({ name, progress }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm">
        <span>{name}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-2 bg-zinc-700 rounded">
        <div
          className="h-2 bg-green-400 rounded"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}