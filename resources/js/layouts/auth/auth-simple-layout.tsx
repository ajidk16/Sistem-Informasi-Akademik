import AppLogoIcon from '@/components/app-logo-icon';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-gradient-to-br from-blue-800 via-blue-900 to-indigo-900 p-6 md:p-10 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/20 via-transparent to-indigo-800/20"></div>
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/3 right-0 w-48 h-48 bg-indigo-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl"></div>

            {/* Animated floating orbs */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-white/20 rounded-full animate-bounce"></div>
            <div className="absolute top-40 right-20 w-3 h-3 bg-white/30 rounded-full animate-ping"></div>
            <div className="absolute bottom-32 left-20 w-2 h-2 bg-white/25 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-white/15 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>

            <div className="w-full max-w-sm relative z-10">
                <div className="flex flex-col gap-8 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/20 p-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                            <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-md">
                                <AppLogoIcon className="size-9 fill-current text-purple-700" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-medium text-gray-900">{title}</h1>
                            <p className="text-center text-sm text-gray-600">{description}</p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
