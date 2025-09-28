'use client'

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import AdminSidebar from '@/components/adminsidebar';
import AdminNavbar from '@/components/adminnavbar';
import { redirect } from 'next/navigation';

interface AdminLayoutProps {
	children: React.ReactNode
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
	const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
	const { data: session } = useSession();

	useEffect(() => {
		const savedState = localStorage.getItem('adminSidebarCollapsed');
		if (savedState !== null) {
			setSidebarCollapsed(JSON.parse(savedState));
		}
	}, []);

	const toggleSidebar = () => {
		const newState = !sidebarCollapsed;
		setSidebarCollapsed(newState);
		localStorage.setItem('adminSidebarCollapsed', JSON.stringify(newState));
	};

	// Check if user is admin
	if (session?.user && session.user.role !== 'ADMIN') {
		redirect('/dashboard');
	}

	if (!session?.user) {
		redirect('/signin');
	}

	return (
		<div className="flex h-screen">
			<AdminSidebar
				isCollapsed={sidebarCollapsed}
				toggleSidebar={toggleSidebar}
			/>
			<div className="flex flex-col flex-1">
				<AdminNavbar isCollapsed={sidebarCollapsed} />
				<main className={`backdrop-blur-sm transition-all duration-300 ${sidebarCollapsed ? 'sm:ml-[60px] ml-[0px]' : 'sm:ml-[180px] ml-[0px]'} pt-16`}>
					<div className="h-full pb-16 md:pb-0">
						{children}
					</div>
				</main>
			</div>
		</div>
	);
};

export default AdminLayout;
