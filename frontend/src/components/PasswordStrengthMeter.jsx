import { CheckIcon, XIcon } from 'lucide-react';
import React from 'react'



import { useWatch } from 'react-hook-form';


export const PasswordCriteria = ({ control }) => {

    const password = useWatch({
        name: "password",
        control,
        defaultValue: ""
    })


    const criteria = [
        { label: "At least 6 characters", met: password.length >= 6 },
        { label: "Contains uppercase letter", met: /[A-Z]/.test(password) },
        { label: "Contains lowercase letter", met: /[a-z]/.test(password) },
        { label: "Contains a number", met: /\d/.test(password) },
        { label: "Contains special character", met: /[^A-Za-z0-9]/.test(password) },
    ];

    return (
        <div className='space-y-1.5 mt-1'>

            {
                criteria.map((item, index) => (
                    <div key={item.label} className='flex items-center gap-2 text-xs'>
                        {
                            item.met ? (
                                <CheckIcon className='size-4 text-green-500' />
                            ) :
                                (
                                    <XIcon className='text-gray-500 size-4' />
                                )
                        }
                        <span className={item.met ? "text-green-500" : "text-gray-400"}>{item.label}</span>

                    </div>
                ))
            }

        </div>
    )
}

const PasswordStrengthMeter = ({ control }) => {

    const password = useWatch({
        name: "password",
        control,
        defaultValue: ""
    })

    const getStrength = (pass) => {
        let strength = 0;
        if (pass.length >= 6) strength++;
        if (pass.match(/[a-z]/) && pass.match(/[A-Z]/)) strength++;
        if (pass.match(/\d/)) strength++;
        if (pass.match(/[^a-zA-Z\d]/)) strength++;
        return strength;
    };

    const strength = getStrength(password);

    const getColor = (strength) => {
        if (strength === 0) return "bg-red-500";
        if (strength === 1) return "bg-red-400";
        if (strength === 2) return "bg-yellow-500";
        if (strength === 3) return "bg-yellow-400";
        return "bg-green-500";
    };

    const getStrengthText = (strength) => {
        if (strength === 0) return "Very Weak";
        if (strength === 1) return "Weak";
        if (strength === 2) return "Fair";
        if (strength === 3) return "Good";
        return "Strong";
    };


    return (
        <div className='mt-2 '>

            <div className='flex items-center justify-between'>
                <span className='text-sm  text-gray-400'>Password Strength</span>
                <span className='text-sm text-gray-400'>{getStrengthText(strength)}</span>
            </div>

            <div className='mt-2.5 w-full flex items-center gap-2'>

                {
                    [...Array(4)].map((_,index)=>(
                       <div key={crypto.randomUUID()}
                          className={`flex-1 rounded-xl h-2 ${index<strength ? getColor(strength):"bg-gray-500"}`}
                     />
                    ))
                }

            </div>

        </div>
    )
}

export default PasswordStrengthMeter
