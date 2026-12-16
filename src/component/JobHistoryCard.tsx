import { jobDetails } from "@/lib/types";
import { formatNaira } from "@/ultiz/formatMoney";

const historyHead = [
  { title: "Service" },
  { title: "Artisan" },
  { title: "Date" },
  { title: "Amount" },
  { title: "Status" },
];

const statusOptions = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "accepted", label: "Accepted" },
  { value: "in_progress", label: "In progress" },
  { value: "awaiting_confirmation", label: "Awaiting confirmation" },
  { value: "completed", label: "Completed" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
  { value: "disputed", label: "Disputed" },
];

const statusStyles: Record<string, string> = {
  completed:
    "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400",
  cancelled: "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400",
  rejected: "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400",
  inprogress:
    "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  awaitingconfirmation:
    "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  accepted: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
};

function JobHistory({
  jobs,
  page,
  totalPages,
  onPageChange,
  status,
  onStatusChange,
}: {
  jobs: jobDetails[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  status: string;
  onStatusChange: (status: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {/* filter */}
      <div className="flex items-center gap-3">
        <label htmlFor="status-filter" className="font-sans text-sm text-muted">
          Filter by status:
        </label>
        <select
          id="status-filter"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-1.5 font-sans text-sm text-text focus:outline-none"
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-border bg-background font-sans transition-colors duration-300">
        <table className="w-full min-w-160 border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              {historyHead.map((h) => (
                <th
                  key={h.title}
                  className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-muted"
                >
                  {h.title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {jobs.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-sm text-muted"
                >
                  No jobs with this status.
                </td>
              </tr>
            )}
            {jobs.map((j) => (
              <tr
                key={j._id}
                className="border-b border-border last:border-b-0 transition-colors hover:bg-secondary"
              >
                <td className="px-5 py-4 text-sm font-medium text-text">
                  {j.category ??
                    (j.type === "private" ? "private booking" : "-")}
                </td>

                <td className="px-5 py-4 text-sm text-muted">
                  {j.artisanId?.fullName ?? "—"}
                </td>

                <td className="px-5 py-4 text-sm text-muted">
                  {new Date(j.createdAt).toLocaleDateString("en-NG")}
                </td>

                <td className="px-5 py-4 text-sm font-medium text-text">
                  {formatNaira(j.price)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                      statusStyles[
                        j.status?.toLowerCase().replace(/[-_\s]/g, "")
                      ] ?? "bg-secondary text-muted"
                    }`}
                  >
                    {j.status?.replace(/[-_]/g, " ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(page - 1, 1))}
          disabled={page === 1}
          className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 font-sans text-sm text-text transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        <span className="text-sm text-muted">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(page + 1, totalPages))}
          disabled={page >= totalPages}
          className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 font-sans text-sm text-text transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default JobHistory;
