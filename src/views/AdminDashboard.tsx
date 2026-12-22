import Button from "@/component/button";
import { useState } from "react";
import Card from "@/component/card";
import { Form } from "@/component/form";
import { InputField } from "@/component/inputField";
import { useCreateAdmin } from "@/api/admin/auth";
import { createAdminDTO, createAdminSchema } from "@/schema/Admin/adminUser";
import useAuthStore from "@/store/authStore";
import AdminJobsTable from "@/component/admin/allJob";
import { useFetchAllJob } from "@/api/admin/job";
import { FaArrowRightLong } from "react-icons/fa6";
import JobsTab from "@/component/admin/jobsTab";
const activeTab = [
  {
    title: "Overview",
  },
  {
    title: "Jobs",
  },
  {
    title: "Artisans",
  },
  {
    title: "Customers",
  },
  {
    title: "Disputes",
  },
  {
    title: "Escrow",
  },
];


function AdminDashboard() {
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const role = useAuthStore((s) => s.user?.role);
  const isSuperAdmin = role === "super_admin";

  const [openModal, setOpenModal] = useState(false);
  const [isActiveTab, setIsActiveTab] = useState("Overview");
  const { mutate, isPending } = useCreateAdmin();
  const { data, isLoading } = useFetchAllJob(1, "all", 5);

  const onSubmit = (data: createAdminDTO) => {
    mutate(
      { ...data },
      {
        onSuccess: () => setOpenModal(false),
      },
    );
  };
  const cardContent = [
    {
      description: "Total jobs",
      icon: "🧾",
      amount: "1,847",
      background: "#E8F1FF",
      percent: "12%",
    },
    {
      description: "Active Artisans",
      icon: "👷",
      amount: "342",
      background: "#E6F7EF",
      percent: "12%",
    },
    {
      description: "Total Customers",
      icon: "👤",
      amount: "30",
      background: "#F2EBFF",
      percent: "12%",
    },
    {
      description: "Disputes",
      icon: "⚠️",
      amount: "7",
      background: "#FFF0E6",
      percent: "12%",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden bg-background pt-24 transition-colors duration-300">
      <div className="container mx-auto flex w-full flex-col gap-[30px] p-3 lg:w-[80%]">
        <section className="flex items-center justify-between gap-3">
          <div className="flex w-[50%] flex-col">
            <h3 className="font-serif text-base font-extrabold text-text md:text-[23px]">
              Welcome, {role}
            </h3>
            <p className="text-muted/50 font-serif text-sm font-medium md:text-[15px]">
              {date}
            </p>
          </div>
          {isSuperAdmin && (
            <Button className="w-[150px]" onClick={() => setOpenModal(true)}>
              Create Admin
            </Button>
          )}
        </section>

        {/* active tab */}
        <section className="mt-4 w-full border-b border-border pb-3">
          <div className="flex w-full items-center justify-between md:w-[60%] lg:w-[45%]">
            {activeTab.map((a) => (
              <h4
                className={`-mb-3 cursor-pointer border-b-2 pb-3 font-sans text-sm font-bold transition-colors ${
                  isActiveTab === a.title
                    ? "border-primary text-primary"
                    : "border-transparent text-muted/60 hover:text-text"
                }`}
                key={a.title}
                onClick={() => setIsActiveTab(a.title)}
              >
                {a.title}
              </h4>
            ))}
          </div>
        </section>

        <section className="w-full">
          {isActiveTab === "Overview" && (
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {cardContent.map((c) => (
                  <div
                    className="h-35 w-full rounded-xl border border-border bg-background p-3 transition-colors duration-300"
                    key={c.description}
                  >
                    <Card
                      desc={c.description}
                      amount={c.amount}
                      icon={c.icon}
                      percent={c.percent}
                      background={c.background}
                    />
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-white p-3">
                <div className="flex justify-between items-center border-b  border-b-muted">
                  <h4 className="font-heading text-sm font-bold p-2  text-text">
                    Recent Jobs
                  </h4>
                  <button
                    className="cursor-pointer p-2 flex font-semibold items-center gap-2 text-xs text-accent font-sans "
                    onClick={() => setIsActiveTab("Jobs")}
                  >
                    View All <FaArrowRightLong />
                  </button>
                </div>
                <AdminJobsTable jobs={data?.jobs ?? []} isLoading={isLoading} />
              </div>
            </div>
          )}

          {isActiveTab === "Jobs" && <JobsTab /> }

          {isActiveTab === "Artisans" && (
            <div>
              <h3>Aritsans</h3>
            </div>
          )}

          {isActiveTab === "Customers" && (
            <div>
              <h3>Customers</h3>
            </div>
          )}

          {isActiveTab === "Disputes" && (
            <div>
              <h3>Disputes</h3>
            </div>
          )}

          {isActiveTab === "Escrow" && (
            <div>
              <h3>Escrow</h3>
            </div>
          )}
        </section>

        {isSuperAdmin && openModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => !isPending && setOpenModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-admin-title"
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-xl transition-colors duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              {/* header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="create-admin-title"
                    className="font-serif text-xl font-extrabold text-text"
                  >
                    Create admin
                  </h3>
                  <p className="mt-1 font-sans text-sm text-muted/70">
                    We'll email them a link to set their own password.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpenModal(false)}
                  className="rounded-md p-1 text-xl leading-none text-muted/60 transition-colors hover:text-text"
                >
                  ✕
                </button>
              </div>

              <Form<createAdminDTO>
                onSubmit={onSubmit}
                schema={createAdminSchema}
              >
                {(methods) => (
                  <div className="flex flex-col gap-4">
                    <InputField
                      label="Full name"
                      type="text"
                      placeholder="Joe Doe"
                      registration={methods.register("fullName")}
                      error={methods.formState.errors.fullName}
                    />
                    <InputField
                      label="Email"
                      type="email"
                      placeholder="joedoe@example.com"
                      registration={methods.register("email")}
                      error={methods.formState.errors.email}
                    />
                    <InputField
                      label="Phone number"
                      type="tel"
                      placeholder="08123546756"
                      registration={methods.register("phoneNumber")}
                      error={methods.formState.errors.phoneNumber}
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <InputField
                        label="State"
                        type="text"
                        placeholder="Lagos"
                        registration={methods.register("state")}
                        error={methods.formState.errors.state}
                      />
                      <InputField
                        label="LGA"
                        type="text"
                        placeholder="Ikeja"
                        registration={methods.register("lga")}
                        error={methods.formState.errors.lga}
                      />
                    </div>

                    <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                      <Button
                        type="button"
                        className="w-full border border-border bg-transparent text-text hover:bg-border/40 sm:w-[120px]"
                        disabled={isPending}
                        onClick={() => setOpenModal(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="w-full sm:w-[120px]"
                        disabled={isPending}
                        isLoading={isPending}
                        loadingText="Sending..."
                      >
                        Submit
                      </Button>
                    </div>
                  </div>
                )}
              </Form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
