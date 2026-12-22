import { AdminJob } from "@/lib/types";
import { formatNaira } from "@/ultiz/formatMoney";
import StatusBadge from "../StatusBadge";

type Props = {
  jobs: AdminJob[];
  showDate?: boolean;

  isLoading?: boolean;
};

function AdminJobsTable({
  jobs,
  showDate = false,

  isLoading = false,
}: Props) {
  const head = [
    "Customer",
    "Artisan",
    "Service",
    ...(showDate ? ["Date"] : []),
    "Status",
    "Amount",
  ];

  return (
    <div className="overflow-x-auto font-sans">
      <table className="w-full min-w-160 border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            {head.map((h) => (
              <th
                key={h}
                className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted font-heading"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {isLoading && (
            <tr>
              <td
                colSpan={head.length}
                className="px-5 py-10 text-center text-sm text-muted"
              >
                Loading jobs...
              </td>
            </tr>
          )}

          {!isLoading && jobs.length === 0 && (
            <tr>
              <td
                colSpan={head.length}
                className="px-5 py-10 text-center text-sm text-muted"
              >
                No jobs found.
              </td>
            </tr>
          )}

          {!isLoading &&
            jobs.map((j) => (
              <tr
                key={j._id}
                className="border-b border-border transition-colors last:border-b-0 hover:bg-secondary"
              >
                <td className="px-5 py-4 text-sm text-text">
                  {j.customerId?.fullName ?? "—"}
                </td>
                <td className="px-5 py-4 text-sm text-muted">
                  {j.artisanId?.fullName ?? "Unassigned"}
                </td>
                <td className="px-5 py-4 text-sm text-muted">
                  {j.category ??
                    (j.type === "private" ? "Private booking" : "—")}
                </td>
                {showDate && (
                  <td className="px-5 py-4 text-sm text-muted">
                    {new Date(j.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                )}
                <td className="px-5 py-4">
                  <StatusBadge status={j.status} />
                </td>
                <td className="px-5 py-4 text-sm font-medium text-text">
                  {formatNaira(j.price)}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminJobsTable;
