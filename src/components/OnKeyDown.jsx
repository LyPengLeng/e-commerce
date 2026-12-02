import React, { useState } from 'react'

function OnKeyDown() {
    const [searchBar, setSearchBar] = useState(false);

    function handleSearch(event) {
        if (event.ctrlKey && event.key.toLowerCase() === 'i') {
            setSearchBar(true);
        }

        if (event.key === 'Escape') {
            setSearchBar(false);
        }
    }

    window.addEventListener("keydown", handleSearch);


    return (
        <div className='w-screen flex justify-center items-center relative'>

            <header class="w-full bg-white shadow-md">
                <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    {/* <!-- Logo --> */}
                    <div class="text-2xl font-bold text-blue-600">
                        MyWebsite
                    </div>

                    {/* <!-- Navigation --> */}
                    <ul class="hidden md:flex items-center gap-8 text-gray-700">
                        <li><a href="#" class="hover:text-blue-600">Home</a></li>
                        <li><a href="#" class="hover:text-blue-600">About</a></li>
                        <li><a href="#" class="hover:text-blue-600">Services</a></li>
                        <li><a href="#" class="hover:text-blue-600">Contact</a></li>
                    </ul>

                    {/* <!-- Buttons --> */}
                    <div class="flex items-center gap-3">
                        <button class="hidden sm:block px-4 py-2 text-gray-700">
                            Login
                        </button>

                        <button class="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                            Get Started
                        </button>
                    </div>

                </nav>
            </header>

            {searchBar && (
                <div className='w-3xl h-auto p-5 border border-gray-400 rounded-md absolute top-20'>
                    <input 
                        type="text" 
                        placeholder='Press ESC to close'
                        className='px-5 py-3 bg-gray-300 w-full rounded-full'/>

                    <div>
                        ....
                    </div>
                </div>
            )}

            
        </div>
    )
}

export default OnKeyDown