import React from 'react'

const contact = () => {
    return (
        <div className="bg-purple-100 min-h-screen flex flex-col items-center justify-center p-8">
            <div className="max-w-3xl w-full bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-3xl font-bold text-purple-800 mb-6 text-center">
                    Contact Us
                </h1>
                <p className="text-black mb-6 text-center">
                    Have questions, feedback, or need help? Feel free to reach out to us!
                </p>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-purple-800">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-purple-500 focus:border-purple-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-purple-800">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-purple-500 focus:border-purple-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-purple-800">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="4"
                            placeholder="Write your message here..."
                            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-purple-500 focus:border-purple-500"
                            required
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-purple-800 text-white py-2 px-4 rounded-lg hover:bg-purple-900 transition"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    )
}

export default contact