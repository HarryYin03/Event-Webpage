import React from 'react'

const Home = () => {
    return (
        <div className='bg-yellow-50 m-0 p-0 min-h-screen pb-20'>
            <header className='flex items-center justify-center flex-col'>
                <h1 className="text-4xl font-bold">Simple Event Webpage</h1>
                <p className='text-[20px] pt-2'>Welcome to our event webpage!</p>
            </header>
            <nav className="flex items-center justify-between bg-black text-white px-8 py-4 shadow-md">
                <h1 className="text-xl font-bold tracking-wide">Event<span className="text-blue-400">Hub</span></h1>

                <div className="flex gap-8 text-lg font-medium">
                    <a href="#about" className="hover:text-blue-400 transition">About</a>
                    <a href="#schedule" className="hover:text-blue-400 transition">Schedule</a>
                    <a href="#speakers" className="hover:text-blue-400 transition">Speakers</a>
                    <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
                </div>
            </nav>
            <section className='m-[30px] flex flex-col bg-gray-50c w-max p-4 '>
                <h2 className='text-red-500 font-bold text-4xl'>About the event</h2>
                <p className='text-2xl'>This event is a simple demonstration of a webpage layout using React and Tailwind CSS.</p>
            </section>
            <section className='m-[30px] bg-gray-50 p-4 items-start w-fit' id='schedule'>
                <h2 className='font-bold text-2xl text-green-300'>Event Schedule</h2>
                <table className='w-max border border-slate-800 border-collapse mt-4 [&>thead>tr]:text-blue-500'>
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Session</th>
                            <th>Contest</th>
                        </tr>
                    </thead>
                    <tbody className='text-center [&>tr>td]:px-6 [&>tr>td]:py-2'>
                        <tr>
                            <td>9:00 AM</td>
                            <td>Opening Keynote</td>
                            <td>John Doe</td>
                        </tr>
                        <tr>
                            <td>10:30 AM</td>
                            <td>React Basics</td>
                            <td>Jane Smith</td>
                        </tr>
                        <tr>
                            <td>1:00 PM</td>
                            <td>Advanced Tailwind CSS</td>
                            <td>Mike Johnson</td>
                        </tr>

                    </tbody>
                </table>
            </section>
            <section className='p-8 m-5 [&>ul>li>strong]:text-blue-700 [&>ul>li]:pb-2 bg-gray-50 items-start w-fit'>
                <h2 className='text-2xl font-bold text-blue-700 mb-3'>Meet the Speakers</h2>
                <ul>
                    <li><strong className=''>John Doe</strong> - Keynote Speaker</li>
                    <li><strong>Jane Smith</strong> - React Expert</li>
                    <li><strong>Mike Johnson</strong> - Tailwind CSS Guru</li>
                </ul>
            </section>
            <section className='bg-white flex flex-col  p-8 m-[30px] [&>form>input]:bg-amber-50 ' id='contact'>
                <h2 className='text-3xl font-bold text-blue-700 pb-[20px]'>Contact Us</h2>
                <form className="flex flex-col space-y-4">
                    <label htmlFor="name">Name:</label>
                    <input id="name" name="name" type="text" className="form-field" />

                    <label htmlFor="email">Email:</label>
                    <input id="email" name="email" type="email" className="form-field" />

                    <label htmlFor="message">Message:</label>
                    <textarea id="message" name="message" rows="4" className="form-field" />

                    <button type="submit" className="btn-primary mt-4">Send</button>
                </form>

            </section>
        </div>
    )
}

export default Home
