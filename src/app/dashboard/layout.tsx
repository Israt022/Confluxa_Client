import DashboardNavbar from "@/component/dashboard/DashboardNavbar";
import DashboardSidebar from "@/component/dashboard/DashboardSidebar";
import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

type UserRole = "user" | "organizer" | "admin";

const DashboardLayout = async({ children,}: {children: ReactNode; }) => {
    const user = await getUserSession();
    console.log('from layout', user);
    if(!user){
        redirect("/login");
    }
    const dashboardUser = {
        ...user,
        role: user.role as UserRole,
    };
    return (
        <div className="flex h-screen bg-background">
            <div className="flex flex-1 overflow-hidden">
                <DashboardSidebar user={dashboardUser}/>
                <div className=" flex-1 overflow-y-auto">
                    <div className="border-b px-5 py-3">
                        <DashboardNavbar user={user} /> 
                    </div>
                    <main className="p-5">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;