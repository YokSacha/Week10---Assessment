import React from 'react';

export default function Navbar({ setPage, currentPage }) {
    return (
        <nav className="flex justify-between items-center p-5 bg-black text-white border-b border-gray-800 sticky top-0 z-50">
            <div className="text-s font-slim">Generation Thailand</div>

            <div className="flex gap-8">

                <button
                    onClick={() => setPage('home')}
                    className={`text-sm transition-colors ${currentPage === 'home' ? 'text-[#b4ff39] font-bold' : 'text-gray-400 hover:text-white'}`}
                >
                    Home
                </button>

                <button
                    onClick={() => setPage('mystory')}
                    className={`text-sm transition-colors ${currentPage === 'mystory' ? 'text-[#b4ff39] font-bold' : 'text-gray-400 hover:text-white'}`}
                >
                    My Story
                </button>
            </div>

            <div className="w-10"></div>
        </nav>
    );
}