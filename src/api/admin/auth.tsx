import {
  useQueryClient,
  useMutation,
  keepPreviousData,
  useQuery,
} from "@tanstack/react-query";

import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";
import { createAdminDTO } from "@/schema/Admin/adminUser";
import apiClient from "@/ultiz/axios";
import { getErrorMessage } from "@/ultiz/axios";

type CreateAdminResponse = {
  success: boolean;
  message: string;
  emailSent: boolean;
  userId: string;
};
const createAdmin = async (data: createAdminDTO) => {
  const response = await apiClient.post<CreateAdminResponse>("/create/admin", data);
  return response.data;
};

export const useCreateAdmin = () => {
  return useMutation({
    mutationFn: createAdmin,
    onSuccess: (data) => {
      if (data.emailSent) {
        toast.success("Admin created and invite sent");
      } else {
        toast.error(
          "Admin created, but the invite email failed. Use resend invite.",
        );
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to create Admin"));
    },
  });
};
