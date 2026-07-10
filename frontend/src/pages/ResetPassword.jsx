import React from 'react'
import { useNavigate, useParams } from "react-router";
import {motion} from "framer-motion";
import useAuthStore from '../store/authStore.js';
import { useForm } from 'react-hook-form';
import { UserLockIcon } from 'lucide-react';
import Input from '../components/Input';
import { toast } from 'sonner';


const ResetPassword = () => {
  const { token } = useParams();
  const {loading,error , resetPassword} = useAuthStore();
  const {handleSubmit,register,watch,formState:{errors},reset} = useForm({mode:"onChange"});
   
  const navigate = useNavigate();

  const onSubmit = async(data)=>{
    const {password,confirmPassword} = data;

    if(password!==confirmPassword){
      toast.error("Password don't match");
      return;
    }

     try {
          await toast.promise(resetPassword( token, password), {
            loading:"Resetting password...",
            success: () => {
              reset();
              navigate("/login",{replace:true})
              return "Password reset successfully"
            },
            error: (err) => {
              return ( err.message || "Failed to reset password.")
            },
          })
    
        } catch (err) {
          reset()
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
          Reset Password
        </h2>
        {error && <p className='text-red-500 text-sm mb-4'>{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className='flex w-full flex-col gap-4'>
          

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

          <Input
            icon={UserLockIcon}
            register={register("confirmPassword", {
              required: 'Confirm password is required',

              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
                message:
                  "Confirm password should be same as password",
              },
            })}
            placeholder="Confirm password"
            error={errors.confirmPassword?.message}
            type="password"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className='w-full py-3 cursor-pointer disabled:cursor-not-allowed px-4 mt-4 bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
            type='submit'
            disabled={loading}
          >
            {loading ? "Resetting..." : "Set New Password"}
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}

export default ResetPassword
