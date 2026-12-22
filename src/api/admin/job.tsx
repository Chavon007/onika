import apiClient from "@/ultiz/axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { AdminJob } from "@/lib/types";

interface AdminJobsResponse {
  success: boolean;
  data: AdminJob[];
  total: number;
  totalPages: number;
  page: number;
}

const fetchAllJob = async (page = 1, limit = 6, status = "all") => {
  const response = await apiClient.get<unknown, AdminJobsResponse>(
    "/admin/jobs",
    { params: { page, limit, ...(status !== "all" && { status }) } },
  );

  return {
    jobs: response.data,
    pagination: {
      page: response.page,
      total: response.total,
      totalPages: response.totalPages,
    },
  };
};

export const useFetchAllJob = (
  page: number,
  status: string = "all",
  limit: number = 6,
) => {
  return useQuery({
    queryKey: ["fetch-All-Job", page, status, limit],
    queryFn: () => fetchAllJob(page, limit, status),
    placeholderData: keepPreviousData,
  });
};