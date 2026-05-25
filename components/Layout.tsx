'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Home, PlusCircle, User, BookOpen } from 'lucide-react';

const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/create', label: '创建', icon: PlusCircle },
    { path: '/study', label: '学习', icon: BookOpen },
    { path: '/profile', label: '我的', icon: User },
];

export default function Layout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Desktop top nav */}
            <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-5xl mx-auto w-full px-6 flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2 text-indigo-600 hover:opacity-80 transition-opacity">
                        <Image src="/logo.svg" alt="EBB Memo" width={28} height={28} />
                        <span className="text-lg text-indigo-600 font-semibold">EBB Memo</span>
                    </Link>
                    <nav aria-label="主导航" className="flex items-center gap-1">
                        {navItems.map(({ path, label, icon: Icon }) => {
                            const active = pathname === path;
                            return (
                                <Link
                                    key={path}
                                    href={path}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${active
                                            ? 'bg-indigo-50 text-indigo-600'
                                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </header>

            {/* Mobile header */}
            <header className="flex md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="w-full px-4 flex items-center h-14">
                    <Link href="/" className="flex items-center gap-2 text-indigo-600">
                        <Image src="/logo.svg" alt="EBB Memo" width={24} height={24} />
                        <span className="text-base text-indigo-600 font-semibold">EBB Memo</span>
                    </Link>
                </div>
            </header>

            {/* Main content */}
            <main className="flex-1 md:pt-16 pt-14 pb-20 md:pb-0">
                <div className="max-w-5xl mx-auto w-full px-4 md:px-6 py-6">
                    {children}
                </div>
            </main>

            {/* Mobile bottom nav */}
            <nav aria-label="移动端导航" className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200">
                {navItems.map(({ path, label, icon: Icon }) => {
                    const active = pathname === path;
                    return (
                        <Link
                            key={path}
                            href={path}
                            className={`flex-1 flex flex-col items-center justify-center py-2 gap-1 transition-colors ${active ? 'text-indigo-600' : 'text-gray-400'
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-xs">{label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
