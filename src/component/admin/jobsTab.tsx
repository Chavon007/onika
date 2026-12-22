import { useFetchAllJob } from "@/api/admin/job";
import AdminJobsTable from "./allJob";
import { useState } from "react";

function JobsTab() {
  const jobsFilterTab = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Accepted", value: "accepted" },
    { label: "In Progress", value: "in_progress" },
    { label: "Awaiting Confirmation", value: "awaiting_confirmation" },
    { label: "Completed", value: "completed" },
    { label: "Rejected", value: "rejected" },
    { label: "Disputed", value: "disputed" },
    { label: "Cancelled", value: "cancelled" },
  ];

  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const { data, isLoading, isFetching } = useFetchAllJob(page, status, 6);

  const totalPages = data?.pagination.totalPages ?? 1;

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };
  return (
    <div>
      <div>
        {jobsFilterTab.map((j) => (
          <button
            type="button"
            key={j.value}
            onClick={() => handleStatusChange(j.value)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors ${
              status === j.value
                ? "border-primary bg-primary text-white"
                : "border-border bg-background text-muted hover:text-text"
            }`}
          >
            {j.label}
          </button>
        ))}
      </div>

      <div
        className={`rounded-xl bg-white p-3 transition-opacity ${
          isFetching && !isLoading ? "opacity-60" : ""
        }`}
      >
        <AdminJobsTable
          jobs={data?.jobs ?? []}
          isLoading={isLoading}
          showDate
        />
      </div>

      <div className="flex items-center justify-between">
        {page > 1 ? (
          <button
            type="button"
            onClick={() => setPage((p) => p - 1)}
            className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 font-sans text-sm text-text transition-colors hover:bg-secondary"
          >
            Previous
          </button>
        ) : (
          <span />
        )}

        <span className="font-sans text-sm text-muted">
          Page {page} of {totalPages}
        </span>

        {page < totalPages ? (
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 font-sans text-sm text-text transition-colors hover:bg-secondary"
          >
            Next
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}


export default JobsTab