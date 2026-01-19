import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {
  const dispatch = useDispatch()
  
  const handleLogout = async () => {
    await authService.logout()
    dispatch(logout())
  }

  return (
    <button 
      onClick={handleLogout}
      className='px-4 py-2 cursor-pointer text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 font-medium'
    >
      Logout
    </button>
  )
}

export default LogoutBtn