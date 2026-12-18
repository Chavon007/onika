import Button from "@/component/button";
import { useState } from "react";
import Card from "@/component/card";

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

  const [isActiveTab, setIsActiveTab] = useState("Overview");
  const cardContent = [
    {
      description: "",
      icon: "",
      amount: "",
      background: "",
    },
      {
      description: "",
      icon: "",
      amount: "",
      background: "",
    },
      {
      description: "",
      icon: "",
      amount: "",
      background: "",
    },
      {
      description: "",
      icon: "",
      amount: "",
      background: "",
    },
      {
      description: "",
      icon: "",
      amount: "",
      background: "",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden bg-background pt-24 transition-colors duration-300">
      <div className="container mx-auto flex w-full flex-col gap-[30px] p-3 lg:w-[80%]">
        <section>
          <div>
            <h3>Welcome, Super Admin</h3>
            <p>{date}</p>
          </div>
          <Button>Create Admin</Button>
        </section>

        {/* active tab */}
        <section>
          <div>
            {activeTab.map((a) => (
              <h4 key={a.title} onClick={() => setIsActiveTab(a.title)}>
                {a.title}
              </h4>
            ))}
          </div>
        </section>

        <section>
          {isActiveTab === "Overview" && (
            <div>
              <h3>home</h3>
            </div>
          )}

          {isActiveTab === "Jobs" && (
            <div>
              <h3>jobs</h3>
            </div>
          )}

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
      </div>
    </div>
  );
}

export default AdminDashboard;
