import React, { useState } from 'react'

const Input = ({ icon: Icon, register, type, error, ...props }) => {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';

    const resultType = isPassword && showPassword ? "text" : type

    return (
        <div className={`relative w-full`}>
            <div  className={`relative ${isPassword && "mb-4"}`}>

                <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
                <Icon className="size-5 text-green-500" />
            </div>

            <input
                type={resultType}
                {...props}
                {...register}
                required
                className={`w-full pl-10  pr-3 py-2 bg-gray-800 rounded-lg border border-gray-700 focus:border-green-500 text-white placeholder-gray-400 transition duration-100 focus:ring-2 focus:ring-green-500 `}
            />

            {
                isPassword &&
                <span onClick={() => setShowPassword(!showPassword)} className='inline-block absolute -bottom-7 hover:underline right-2 text-sm mb-1 font-medium text-green-500 cursor-pointer'>{
                    showPassword ? "Hide" : "Show"
                }</span>
            }

            </div>

            {
                error && <p className={`text-red-500 font-medium  ${isPassword ? "pt-2":"mt-1"}`}>{error}</p>
            }

        </div>
    )
}

export default Input
