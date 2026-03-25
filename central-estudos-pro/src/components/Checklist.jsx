export default function Checklist({ text, done }) {
  return (
    <div className="flex items-center gap-2 mb-2 text-sm">
      <input type="checkbox" checked={done} readOnly />
      <span className={done ? "line-through text-zinc-500" : ""}>
        {text}
      </span>
    </div>
  );
}