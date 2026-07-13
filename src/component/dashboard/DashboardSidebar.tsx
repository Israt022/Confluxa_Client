'use client';
// import {Bell, Bookmark, Briefcase, CreditCard, Envelope, FileText, Gear, House, LayoutSideContentLeft, Magnifier, Person} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import Link from "next/link";
import { Building, History, List, Ticket, User, Users } from "lucide-react";
import Logo from "../shared/Logo";
import { BiLogOut } from "react-icons/bi";
import { authClient } from "@/lib/auth-client";
import { CgProfile } from "react-icons/cg";
import { IoIosAddCircleOutline } from "react-icons/io";
import { CiCircleList } from "react-icons/ci";
import { BsChatSquareQuote } from "react-icons/bs";
import { FaChartBar } from "react-icons/fa";
import LogoutButton from "../shared/LogoutButton";

type UserRole = "user" | "organizer" | "admin";
interface User {
    role?: UserRole;
}

const DashboardSidebar = ({ user }: { user: User }) => {
    // console.log(user,'dashboard sidebar');
// console.log(user);
    const organizerNavLinks = [
        { icon: CgProfile, href: "/dashboard/organizer", label: "Organizer Profile" },
        { icon: CgProfile, href: "/dashboard/organizer/add_event", label: "Add Event" },
        { icon: CgProfile, href: "/dashboard/organizer/my_event", label: "My Event" },
        { icon: CgProfile, href: "/dashboard/organizer/booking_request", label: "Booking Request" },
    ]

    const userNavLinks = [
        { icon: CgProfile, href: "/dashboard/user", label: "User Profile" },
        { icon: List, href: "/dashboard/user/my_booking_event", label: "My Booking" },
        { icon: History, href: "/dashboard/user/booking_history", label: "Booking History" },
    ];

    const adminNavLinks = [
        { icon: CgProfile, href: "/dashboard/admin", label: "Admin Profile" },
    ];

    const navLinksMap = {
        user : userNavLinks,
        organizer : organizerNavLinks,
        admin : adminNavLinks
    }
    
    const role: UserRole = user?.role ?? "user";

    const navItems = navLinksMap[role];
    // const role = user?.userRole;
    console.log(user.role,"sidebar")

    const navContent = (
        <div className="flex h-full flex-col">
            
            {/* Logo */}
            <Link href={'/'}>
                <div className="border-b border-purple-500/30 pb-5 flex gap-2">
                <Logo />
                <div className="leading-tight">
                        <h1 className="text-2xl font-black tracking-tight">
                            <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">
                                Confluxa
                            </span>
                        </h1>

                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
                            Event Management
                        </p>
                    </div>
                </div>
            </Link>

            {/* Navigation */}
            <nav className="mt-6 flex flex-1 flex-col gap-2">
            {navItems.map((item) => (
                // <Link
                // key={item.label}
                // href={item.href}
                // className="
                //     flex items-center gap-3
                //     rounded-xl px-4 py-3
                //     text-sm font-medium
                //     transition-all duration-200
                //     hover:bg-purple-500/10
                //     hover:text-purple-600
                // "
                // >
                <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-purple-500/10 hover:text-purple-600"
                    >
                <item.icon className="size-5" />
                {item.label}
                </Link>
            ))}
            </nav>

            {/* Logout Button */}
            <div className="mt-auto border-t border-default pt-4">
                <LogoutButton />
            </div>
        </div>
    );
  return (
    <>
        <aside className="hidden w-64 shrink-0 border-r border-default p-4 lg:block">
            {navContent}
        </aside>
        <Drawer>
            <Button 
                className={"lg:hidden rounded-none py-9"} 
                variant="secondary" 
            >
                {/* <LayoutSideContentLeft /> */}
                Menu
            </Button>
            <Drawer.Backdrop>
                <Drawer.Content placement="left">
                <Drawer.Dialog>
                    <Drawer.CloseTrigger />
                    <Drawer.Header>
                    <Drawer.Heading>
                        
                    </Drawer.Heading>
                    </Drawer.Header>
                    <Drawer.Body>
                        {navContent}
                    </Drawer.Body>
                </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    </>
  );
};

export default DashboardSidebar;