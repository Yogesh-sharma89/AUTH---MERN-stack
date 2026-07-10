import React from 'react'
import { useParams } from "react-router";

const ResetPassword = () => {
    const {token} = useParams();
  return (
    <div>
      Hey here is your reset password {token}
    </div>
  )
}

export default ResetPassword
