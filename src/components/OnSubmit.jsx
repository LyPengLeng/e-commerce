
import React, { useState } from 'react'

function OnSubmit() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [success, setSuccess] = useState(false);
    const [message, setMessage] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        if (email === "name" && password === "123") {
            setMessage("Login successfully");

            setTimeout(() => {
                setSuccess(true);
            }, 3000);
        } else {
            setMessage("Invalid email or password");
        }
    }

    if (!success) {
        return (
            <div className='w-screen h-screen flex justify-center items-center'>
                <div className='w-xl border border-gray-300 p-5'>
                    <h2 className='text-center my-10 text-5xl'>Login form</h2>

                    <form
                        action=""
                        onSubmit={handleLogin}
                        className='flex flex-col gap-10'>

                        <div className='flex flex-col gap-3'>
                            <label htmlFor="">Email</label>
                            <input
                                type="text"
                                onChange={(event) => {setEmail(event.target.value)}}
                                className='border px-5 py-2 rounded-full'/>
                        </div>

                        <div className='flex flex-col gap-3'>
                            <label htmlFor="">Password</label>
                            <input
                                type="password"
                                onChange={(event) => setPassword(event.target.value)}
                                className='border px-5 py-2 rounded-full'/>
                            {(password.length >= 8) ? (
                                <div></div>
                            ) : (
                                <div>Password at least 8 character</div>
                            )}
                        </div>

                        {message}

                        <button type='submit' className='py-2 rounded-full text-gray-50 bg-blue-800'>Login</button>
                    </form>
                </div>
            </div>
        )
    }

    if (success) {
        return (
            <div className='w-screen h-screen flex justify-center items-center'>
                <h2>Go to home page</h2>
            </div>
        )
    }
}

export default OnSubmit
