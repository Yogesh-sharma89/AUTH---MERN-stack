import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import Input from '../components/Input';
import { Link, useNavigate } from "react-router"
import { Loader, MailIcon, User2Icon, UserLockIcon } from 'lucide-react';
import PasswordStrengthMeter, { PasswordCriteria } from '../components/PasswordStrengthMeter';
import useAuthStore from '../store/authStore.js';
import { toast } from "sonner"
import SignupLoader from '../components/SignupLoader.jsx';

const SignupPage = () => {


  const { register, reset, handleSubmit, control, formState: { errors } } = useForm({ mode: "onChange" });


  const { signup, loading,error } = useAuthStore();
  const navigate = useNavigate();



  const onSubmit = async (data) => {

    const { email, password, fullname } = data;

    try {

      await toast.promise(signup(fullname, email, password), {
        loading:"Creating your account....",
        success: () => {
          reset();
          navigate("/verify-email")
          return "Account created successfully"
        },
        error: (err) => {
          return ( err.message || "Failed to create account.")
        },
      })

      

    } catch (err) {
      reset()
      console.error(err);

    }

  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "backInOut" }}
      className='max-w-md w-full bg-gray-800  rounded-xl overflow-hidden shadow-xl opacity-50 backdrop-blur-xl '
    >

      <div className='p-6  backdrop-blur-md'>

        <h1 className='text-3xl select-none font-medium text-transparent bg-clip-text overflow-hidden text-center bg-linear-to-r from-green-400 to-emerald-500 mb-8'>
          Create Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-5'>

          <Input
            icon={User2Icon}
            register={register("fullname", {
              required: 'Fullname is required',
              pattern: {
                value: /^(?!\s*$).+/,
                message: "Invalid fullname"
              }
            })}
            placeholder="Fullname"
            error={errors.fullname?.message}
          />

          <Input
            icon={MailIcon}
            register={register("email", {
              required: 'Email is required',
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                message: "Invalid Email address"
              }
            })}
            placeholder="Email"
            error={errors.email?.message}
            type="email"
          />


          <Input
            icon={UserLockIcon}
            register={register("password", {
              required: 'Password is required',

              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
                message:
                  "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
              },
            })}
            placeholder="Password"
            error={errors.password?.message}
            type="password"
          />

          {
            error && <p className='text-red-500 font-semibold mt-2'>{error}</p>
          }


          {/* password strength meter  */}

          <PasswordStrengthMeter control={control} />

          <PasswordCriteria control={control} />


          <motion.button
            className={`w-full text-center inline-flex items-center jusitfy-center py-2 px-2 bg-linear-to-br from-green-500 to-emerald-600 text-white font-medium rounded-lg shadow-lg hover:bg-green-600 hover:to-emerald-700 outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200  
              ${loading ? "pointer-none cursor-not-allowed":"cursor-pointer"}
              `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            type='submit'
          >
            {
              loading ? (
                <Loader className='size-5 animate-spin mx-auto'/>
              ) :
                <span className='text-center mx-auto '>Sign up</span>

            }
          </motion.button>

        </form>

      </div>



      <div className='w-full py-4 px-10 bg-gray-900 flex items-center justify-center'>
        <p className='text-white font-medium '>
          Already have an account? {" "}
          <Link className='text-green-500 hover:underline cursor-pointer' to={'/login'}>Log in</Link>
        </p>
      </div>

    </motion.div>
  )
}

export default SignupPage
