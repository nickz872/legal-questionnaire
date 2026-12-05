export function ProgressBar({ answered, total }: { answered: number; total: number }) {
  return <div className="progress"><span>{answered} of {total} answered</span><progress value={answered} max={total || 1}/></div>;
}
