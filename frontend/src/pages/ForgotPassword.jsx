import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, Watch } from 'react-hook-form'
import { ArrowLeftIcon, Loader, MailIcon, UserLockIcon } from 'lucide-react';
import Input from '../components/Input';
import { Link } from 'react-router';
import useAuthStore from '../store/authStore.js';
import { toast } from 'sonner';
const ForgotPassword = () => {

  const [isSubmitted,setIsSubmitted]  = useState(false)
   const { register, reset,watch, handleSubmit,  formState: { errors } } = useForm({ mode: "onChange" });

   const {loading,forgotPassword} = useAuthStore();

   const email = watch("email");

   const onSubmit = async (data) => {

    const { email } = data;

    try {

      await toast.promise(forgotPassword(email), {
        loading:"Sending reset password mail....",
        success: () => {
          reset();
          setIsSubmitted(true)
          return "Please check your email"
        },
        error: (err) => {
          return ( err.message || "Failed to send reset mail.")
        },
      })
    } catch (err) {
      reset()
      setIsSubmitted(false);
      console.error(err);
    }

  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
    >
      <div className='p-8'>
        <h2 className='text-3xl font-bold mb-6 text-center bg-linear-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>
          Forgot Password
        </h2>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <p className='text-gray-300 mb-6 text-center'>
              Enter your email address and we'll send you a link to reset your password.
            </p>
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
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className='w-full py-3 px-4 bg-linear-to-r mt-6 from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 cursor-pointer transition duration-200'
              type='submit'
            >
              {loading ? <Loader className='size-6 animate-spin mx-auto' /> : "Send Reset Link"}
            </motion.button>
          </form>
        ) : (
          <div className='text-center'>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'
            >
              <MailIcon className='h-8 w-8 text-white' />
            </motion.div>
            <p className='text-gray-300 mb-6'>
              If an account exists for {email}, you will receive a password reset link shortly.
            </p>
          </div>
        )}
      </div>

      <div className='px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center'>
        <Link to={"/login"} className='text-sm text-green-400 hover:underline flex items-center'>
          <ArrowLeftIcon className='h-4 w-4 mr-2' /> Back to Login
        </Link>
      </div>
    </motion.div>
  )
}

export default ForgotPassword
