import React from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Loader, MailIcon, UserLockIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import Input from '../components/Input';
import useAuthStore from '../store/authStore.js';
import { toast } from 'sonner';
const LoginPage = () => {


  const { register, reset, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });

  const { login, loading,error } = useAuthStore();  
  const navigate = useNavigate();

  const onSubmit = async (data) => {

    const { email, password } = data;

    try {

      await toast.promise(login( email, password), {
        loading:"Logging in...",
        success: () => {
          reset();
          navigate("/dashboard")
          return "Login successfull"
        },
        error: (err) => {
          return ( err.message || "Failed to login.")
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

      <div className='p-6 backdrop-blur-md'>

        <h1 className='text-3xl select-none font-medium text-transparent bg-clip-text overflow-hidden text-center bg-linear-to-r from-green-400 to-emerald-500 mb-8'>
          Welcome back
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-5'>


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


          <Link to={'/forgot-password'} className='text-green-500 font-medium hover:underline'>
            Forgot Password ?
          </Link>



          <motion.button
            className={`w-full py-2 px-2 bg-linear-to-br from-green-500 to-emerald-600 text-white font-medium rounded-lg shadow-lg hover:bg-green-600 hover:to-emerald-700 outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 cursor-pointer `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            type='submit'
          >

           {
              loading ? (
                <Loader className='size-5 animate-spin mx-auto'/>
              ) :
                <span className='text-center mx-auto '>Log in</span>

            } 

          </motion.button>

        </form>

      </div>

      <div className='w-full py-4 px-10 bg-gray-900 flex items-center justify-center'>
        <p className='text-white font-medium '>
          Don't have a account? {" "}
          <Link className='text-green-500 hover:underline cursor-pointer' to={'/signup'}>Sign up</Link>
        </p>
      </div>

    </motion.div>
  )
}

export default LoginPage
