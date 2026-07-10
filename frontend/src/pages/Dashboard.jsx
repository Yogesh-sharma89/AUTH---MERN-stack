import React, { useCallback, useEffect } from 'react'
import useAuthStore from '../store/authStore.js';
import { toast } from 'sonner';
import { Loader, LogOutIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion } from "framer-motion"
import { formatDate } from '../utils/formatDate.js';

const Dashboard = () => {

  const navigate = useNavigate();
  const { logout, loading, error, user } = useAuthStore();

  const handleLogout = async () => {
    try {
      await toast.promise(logout(), {
        loading: "Logging you out...",
        success: () => {
          navigate("/login", { replace: true })
          return "Logout successfull";
        },
        error: (err) => (err.message || "failed to logout")
      })

    } catch (err) {
      console.log(err)
    }
  }



  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className='max-md:max-w-md lg:w-md xl:w-lg mx-auto p-6 bg-gray-900 opacity-50 backdrop-blur-lg rounded-xl border border-gray-600 shadow-xl'
    >

      <h2 className='text-3xl font-medium text-center mb-6  bg-linear-to-r text-transparent bg-clip-text from-green-400 to-emerald-600'>
        Dashboard
      </h2>

      <div className='space-y-6'>
        <motion.div
          className='p-4 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className='text-xl font-semibold text-green-400 mb-3'>Profile Information</h3>
          <p className='text-gray-300'>Name: {user.fullname}</p>
          <p className='text-gray-300'>Email: {user.email}</p>
        </motion.div>

        <motion.div
          className='p-4 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className='text-xl font-semibold text-green-400 mb-3'>Account Activity</h3>
          <p className='text-gray-300'>
            <span className='font-bold'>Joined: </span>
            {new Date(user.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p className='text-gray-300'>
            <span className='font-bold'>Last Login: </span>

            {formatDate(user.
              lastLoginAt)}
          </p>
        </motion.div>
      </div>

      <motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.6 }}
				className='mt-4'
			>
				<motion.button
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					onClick={handleLogout}
					className='w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 text-white 
				font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700
				 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 cursor-pointer'
				>
					{
              loading ? (
                <Loader className='size-5 animate-spin mx-auto'/>
              ) :
                <span className='text-center mx-auto '>Log out</span>

            } 
				</motion.button>
			</motion.div>

    </motion.div>
  )
}

export default Dashboard
