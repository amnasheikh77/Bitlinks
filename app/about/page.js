import React from 'react'

const about = () => {
    return (
        <div className="bg-purple-100 min-h-screen flex flex-col items-center justify-center p-8">
            <div className="max-w-4xl text-center">
                <h1 className="text-4xl font-bold text-purple-800 mb-4">About BitLinks</h1>
                <p className="text-lg text-black mb-6">
                    BitLinks is your go-to solution for creating short and efficient URLs.
                    We understand the need for simplicity and privacy in the world of URL
                    shorteners. Unlike many other services, BitLinks does not track your
                    activity or ask for unnecessary details. Our mission is to provide a
                    seamless, secure, and user-friendly experience for everyone.
                </p>
                <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full md:w-1/3">
                        <h2 className="text-2xl font-semibold text-purple-800 mb-2">
                            Why Choose Us?
                        </h2>
                        <p className="text-black">
                            - No tracking, no login required. <br />
                            - Fast and reliable URL shortening. <br />
                            - Perfect for individuals and businesses alike.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full md:w-1/3">
                        <h2 className="text-2xl font-semibold text-purple-800 mb-2">
                            Our Vision
                        </h2>
                        <p className="text-black">
                            We aim to make URL shortening straightforward and accessible to
                            everyone. Your convenience and privacy are our top priorities.
                        </p>
                    </div>
                </div>
                <div className="mt-8">
                    <a
                        href="/shorten"
                        className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-purple-700"
                    >
                        Try BitLinks Now
                    </a>
                </div>
            </div>
        </div>
    )
}

export default about

