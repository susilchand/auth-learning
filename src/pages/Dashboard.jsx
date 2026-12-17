import { useUser, UserButton } from "@clerk/react";

function Dashboard() {
  const { user } = useUser();

  return (
    <div style={{ padding: "40px" }}>
      <h1>My Dashboard</h1>

      <p>Welcome, {user?.firstName}!</p>

      <p>
        Email: {user?.primaryEmailAddress?.emailAddress}
      </p>

      <UserButton />
    </div>
  );
}

export default Dashboard;