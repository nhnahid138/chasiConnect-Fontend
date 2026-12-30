export type Role = "admin" | "farmer" | "investor" | "landowner";
const n = (label: string, href: string) => ({ label, href });
const common = [n("My Reports", "/reports"), n("Account Settings", "/account")];
export const NAV = {
  admin: [n("Admin Dashboard","/admin/dashboard"), n("Users","/admin/users"), n("Roles","/admin/roles"), n("Farmer Verification","/admin/farmers"), n("Project Approvals","/admin/projects"), n("All Investments","/admin/investments"), n("Payments","/admin/transactions"), n("Return Distribution","/admin/returns"), n("Investor List","/admin/investors"), n("Landowner List","/admin/landowners"), n("Browse Land","/lands"), n("Manage Reports","/admin/reports"), n("Activity Logs","/admin/activity-logs"), ...common],
  farmer: [n("Farmer Dashboard","/farmer/dashboard"), n("My Projects","/farmer/projects"), n("Browse Land","/lands"), n("Hiring Inbox","/farmer/hiring"), n("Harvests","/farmer/harvests"), n("Project Investors","/farmer/investors"), n("Farmer Profile","/farmer/profile"), ...common],
  investor: [n("Portfolio","/investor/dashboard"), n("Explore Projects","/projects"), n("My Investments","/investor/investments"), n("Transactions","/investor/transactions"), n("Returns","/investor/returns"), n("Investor Profile","/investor/profile"), ...common],
  landowner: [n("Landowner Dashboard","/landowner/dashboard"), n("My Lands","/landowner/lands"), n("Find Farmers","/farmers"), n("Sent Requests","/landowner/hiring"), n("Landowner Profile","/landowner/profile"), ...common],
};
