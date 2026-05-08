import React from 'react';
import myPhoto from "../assets/profileQuote.jpg"

export default function Mystory() {
    return (
        <section className="text-center py-20 px-4">
            <h1 className="text-5xl font-bold mb-6">My Story</h1>
            <div className="max-w-2xl mx-auto text-gray-300 leading-relaxed text-lg">
                <p>
                    This is my progress. A little bit further to the unknown road ahead of me.
                </p>
                <h2>
                    Never stop learning as life never stop teaching.
                </h2>
            </div>

            <div className="max-w-2xl mx-auto mb-6">
                <img
                    src={myPhoto}
                    alt="Profile"
                    className="w-full h-auto rounded-lg shadow-lg"
                />
            </div>
        </section>
    );
}