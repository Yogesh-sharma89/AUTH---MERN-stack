import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner';
import useAuthStore from '../store/authStore.js';
import { useNavigate } from 'react-router';
import SignupLoader from '../components/SignupLoader.jsx';
import { Loader } from 'lucide-react';
const VerifyEmail = () => {


    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);

    const {verifyEmail,loading,error} = useAuthStore()

    const handleChange = (index, value) => {

        if (isNaN(value)) return;

        if (value.length > 1) {
            const data = value.replace(/\D/g, ""); //means only numbers 

            if (data.length === code.length) {
                const newOtp = data.split("");
                setCode(newOtp);
                inputRefs.current[code.length - 1].focus(); // Focus the last box
            }

            return;
        }

        const newOtp = [...code];

        newOtp[index] = value.substring(value.length - 1);
        setCode(newOtp);

        //then move to next number 
        if (value && index < newOtp.length - 1) {
            inputRefs.current[index + 1].focus();
        }

    }

    const handleKeyChange = (index, e) => {
        if (e.key === "Backspace") {

            const newOtp = [...code];
            if (code[index]) {

                newOtp[index] = "";
                setCode(newOtp);

                if (index > 0) {
                    inputRefs.current[index - 1].focus(); //move focus to previous input
                }
            } else if (index > 0) {
                newOtp[index - 1] = "";
                setCode(newOtp);
                inputRefs.current[index - 1].focus();
            }

        }
    }

    const navigate = useNavigate();

    const handleVerifyEmail = async()=>{
        const otp =code.join("");
        if( otp.length!==code.length){
            toast.warning("Invalid OTP");
            return;
        }
        try{
          await toast.promise(verifyEmail(otp),{
            loading:"Verifying Email",
            success:()=>{
                setCode(["", "", "", "", "", ""]);
                navigate("/dashboard");
                return "Email verified successfully"
                
            },
            error: (err) => {
                navigate("/verify-email")
                return ( err.message || "Failed to create account.")
             },
        })

        }catch(err){
            console.log(err);
            setCode(["", "", "", "", "", ""]);
        }

        
    }


    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "backInOut" }}
            className='max-w-md w-full bg-gray-800  rounded-xl overflow-hidden shadow-xl opacity-50 backdrop-blur-xl '
        >

            <div className='p-8 backdrop-blur-xl not-first:w-full flex flex-col gap-4'>


                <h1 className='text-2xl select-none font-medium text-transparent bg-clip-text overflow-hidden text-center bg-linear-to-r from-green-400 to-emerald-500 '>
                    Verify Your Email
                </h1>

                <p className='text-xs text-white/90 text-center'>
                    Enter the 6-digit code sent to your email address
                </p>

                {/* otp input  */}

                <div className='w-full justify-center mt-4 flex items-center gap-3'>

                    {
                        code.map((digit, index) => (

                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                inputMode='numeric'
                                pattern='[0-9]*'
                                onKeyDown={(e) => handleKeyChange(index, e)}
                                value={digit}
                                required
                              
                                onChange={(e) => handleChange(index, e.target.value)}
                                className="md:w-13  md:h-14 w-11 h-11 text-center text-xl font-bold border-2 border-slate-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none bg-gray-700 text-white transition-all "
                            />
                        ))
                    }

                </div>

                {
                    error && <p className='text-red-500 font-medium mt-2'>{error}</p>
                }

                <motion.button
                  disabled={!(code.join(""))}
                    className={`w-full disabled:cursor-not-allowed mt-4 py-2 px-2 bg-linear-to-br from-green-500 to-emerald-600 text-white font-medium rounded-lg shadow-lg hover:bg-green-600 hover:to-emerald-700 outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 cursor-pointer `}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                   
                    onClick={handleVerifyEmail}
                >
                     {
              loading ? (
                <Loader className='size-5 animate-spin  mx-auto' />
              ) :
                <span className='text-center mx-auto '>Verify Email</span>

            }
                </motion.button>

            </div>

        </motion.div>
    )
}

export default VerifyEmail
