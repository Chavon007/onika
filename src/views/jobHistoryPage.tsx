import { useState } from "react";
import { useCustomerJobHistory } from "@/api/job";
import JobHistory from "@/component/JobHistoryCard";

function JobHistoryPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const { data, isLoading, isError } = useCustomerJobHistory(page, status);

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1); 
  };

  if (isLoading && !data)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-main" />
          <p className="font-sans text-sm font-medium text-muted">Loading...</p>
        </div>
      </div>
    );

  if (isError)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-sans text-sm font-medium text-muted">
          Failed to load job history
        </p>
      </div>
    );

  const jobs = data?.jobs ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;
  const total = data?.pagination?.total ?? 0;

  // only show the big "no history" message when no filter is applied
  if (total === 0 && status === "all")
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="rounded-xl border border-border bg-white px-8 py-5 font-heading text-sm font-medium text-muted shadow-sm">
          You have no job history yet!
        </p>
      </div>
    );

  return (
    <JobHistory
      jobs={jobs}
      page={page}
      totalPages={totalPages}
      onPageChange={setPage}
      status={status}
      onStatusChange={handleStatusChange}
    />
  );
}

export default JobHistoryPage;