"use client";

export default function Button({ children, ...props }: any) {
    return (
        <button
            {...props}
            className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600
                       hover:from-indigo-500 hover:to-purple-500 text-white font-medium
                       shadow-lg shadow-indigo-700/30 transition disabled:opacity-50"
        >
            {children}
        </button>
    );
}
