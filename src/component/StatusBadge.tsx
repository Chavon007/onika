const statusStyles: Record<string, string> = {
  completed: "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400",
  cancelled: "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400",
  rejected: "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400",
  disputed: "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  inprogress: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  awaitingconfirmation: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  accepted: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
};

function StatusBadge({ status }: { status: string }) {
  const key = status?.toLowerCase().replace(/[-_\s]/g, "");
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
        statusStyles[key] ?? "bg-secondary text-muted"
      }`}
    >
      {status?.replace(/[-_]/g, " ")}
    </span>
  );
}

export default StatusBadge;