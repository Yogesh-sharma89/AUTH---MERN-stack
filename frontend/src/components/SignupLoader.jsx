import { Loader } from 'lucide-react'
import React from 'react'

const SignupLoader = ({text}) => {
  return (
    <div className='flex items-center gap-3 mx-auto'>
        <Loader className='size-4 animate-spin'/>
        <span className='text-sm font-medium'>{text}</span>
    </div>
  )
}

export default SignupLoader
