import AppLogoIcon from '@/components/app-logo-icon';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    title?: string;
    description?: string;
}

export default function AuthSplitLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-gradient-to-br from-indigo-600 via-blue-700 to-purple-800 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900 p-10 text-white lg:flex overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-indigo-600/30 to-purple-700/20 dark:from-indigo-500/10 dark:via-blue-600/20 dark:to-purple-700/15"></div>

                {/* Floating Animation Orbs */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 dark:bg-blue-400/5 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-1/4 -right-20 w-60 h-60 bg-blue-300/10 dark:bg-indigo-400/8 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-1/4 -left-16 w-32 h-32 bg-purple-300/15 dark:bg-purple-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-10 right-10 w-24 h-24 bg-indigo-300/20 dark:bg-blue-500/8 rounded-full blur-lg animate-bounce" style={{ animationDelay: '2s', animationDuration: '4s' }}></div>

                {/* Geometric Pattern Background */}
                <div className="absolute inset-0 opacity-5">
                    <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="hexagons" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" fill="currentColor" fillOpacity="0.1"/>
                            </pattern>
                        </defs>
                        <rect width="100" height="100" fill="url(#hexagons)"/>
                    </svg>
                </div>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col justify-center h-full">
                    {/* Logo Section with Glow Effect */}
                    <div className="text-center mb-12">
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-white/20 dark:bg-blue-400/20 rounded-full blur-xl"></div>
                            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/15 dark:bg-white/10 backdrop-blur-sm border border-white/20 dark:border-blue-400/30 mx-auto shadow-2xl">
                                <AppLogoIcon className="size-12 fill-current text-white drop-shadow-lg" />
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">SIAKAD</h1>
                        <p className="text-xl text-blue-100 dark:text-blue-200 font-light">Sistem Informasi Akademik</p>
                        <div className="mt-4 w-16 h-1 bg-gradient-to-r from-blue-300 to-purple-300 dark:from-blue-400 dark:to-indigo-400 rounded-full mx-auto"></div>
                    </div>

                    {/* Enhanced Feature Cards */}
                    <div className="space-y-6 max-w-sm mx-auto">
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 dark:from-blue-500/15 dark:to-indigo-500/15 rounded-xl blur"></div>
                            <div className="relative flex items-center gap-4 p-4 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/8 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 dark:from-blue-500 dark:to-blue-700 flex items-center justify-center shadow-lg group-hover:shadow-blue-400/50 dark:group-hover:shadow-blue-500/30 transition-all duration-300">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-white text-sm mb-1">Manajemen Akademik</h3>
                                    <p className="text-blue-100 dark:text-blue-200 text-xs opacity-90">Kelola kurikulum dan jadwal</p>
                                </div>
                                <div className="w-2 h-2 bg-blue-300 dark:bg-blue-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </div>

                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-green-400/20 dark:from-emerald-500/15 dark:to-green-500/15 rounded-xl blur"></div>
                            <div className="relative flex items-center gap-4 p-4 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/8 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 dark:from-emerald-500 dark:to-green-700 flex items-center justify-center shadow-lg group-hover:shadow-emerald-400/50 dark:group-hover:shadow-emerald-500/30 transition-all duration-300">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-white text-sm mb-1">Data Mahasiswa</h3>
                                    <p className="text-blue-100 dark:text-blue-200 text-xs opacity-90">Profil dan riwayat akademik</p>
                                </div>
                                <div className="w-2 h-2 bg-emerald-300 dark:bg-emerald-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </div>

                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-violet-400/20 dark:from-purple-500/15 dark:to-violet-500/15 rounded-xl blur"></div>
                            <div className="relative flex items-center gap-4 p-4 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:bg-white/15 dark:hover:bg-white/8 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-400 to-violet-600 dark:from-purple-500 dark:to-violet-700 flex items-center justify-center shadow-lg group-hover:shadow-purple-400/50 dark:group-hover:shadow-purple-500/30 transition-all duration-300">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-white text-sm mb-1">Laporan & Analisis</h3>
                                    <p className="text-blue-100 dark:text-blue-200 text-xs opacity-90">Dashboard dan statistik</p>
                                </div>
                                <div className="w-2 h-2 bg-purple-300 dark:bg-purple-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Quote with Enhanced Styling */}
                    <div className="mt-12 text-center relative">
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-white/5 dark:bg-white/3 rounded-lg blur"></div>
                            <blockquote className="relative italic text-blue-100 dark:text-blue-200 max-w-md mx-auto leading-relaxed px-6 py-4 bg-white/5 dark:bg-white/3 rounded-lg border border-white/10 dark:border-white/5">
                                <svg className="w-6 h-6 text-blue-300 dark:text-blue-400 mb-2 mx-auto opacity-60" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                                </svg>
                                "Menuju digitalisasi pendidikan yang cerdas, terintegrasi, dan berkelanjutan untuk masa depan akademik yang gemilang"
                            </blockquote>
                        </div>
                        <div className="mt-6 flex justify-center items-center gap-2">
                            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-300 dark:to-blue-400 rounded"></div>
                            <div className="w-1.5 h-1.5 bg-blue-300 dark:bg-blue-400 rounded-full"></div>
                            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-blue-300 dark:to-blue-400 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <Link href={route('home')} className="relative z-20 flex items-center justify-center lg:hidden">
                        <AppLogoIcon className="h-10 fill-current text-black sm:h-12" />
                    </Link>
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-xl font-medium">{title}</h1>
                        <p className="text-sm text-balance text-muted-foreground">{description}</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
