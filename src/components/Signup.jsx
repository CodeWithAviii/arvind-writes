import React, {useState} from 'react'
import authService from '../appwrite/auth'
import {Link ,useNavigate} from 'react-router-dom'
import {login} from '../store/authSlice'
import {Button, Input, Logo} from './index.js'
import {useDispatch} from 'react-redux'
import {useForm} from 'react-hook-form'

function Signup() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()

    const create = async(data) => {
        setError("")
        setLoading(true)
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userData = await authService.getCurrentUser()
                if(userData) dispatch(login(userData));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-[80vh] flex items-center justify-center px-4 py-8'>
            <div className='w-full max-w-md'>
                <div className='bg-theme-secondary rounded-2xl p-8 card-shadow border border-theme'>
                    {/* Logo */}
                    <div className="mb-6 flex justify-center">
                        <div className='w-16 h-16 accent-gradient rounded-2xl flex items-center justify-center'>
                            <span className='text-white font-bold text-3xl'>A</span>
                        </div>
                    </div>
                    
                    <h2 className="text-center text-2xl font-bold text-theme-primary mb-2">
                        Create your account
                    </h2>
                    <p className="text-center text-theme-secondary mb-8">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-medium text-indigo-500 hover:text-indigo-400 transition-colors"
                        >
                            Sign In
                        </Link>
                    </p>
                    
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg mb-6 text-center">
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit(create)}>
                        <div className='space-y-5'>
                            <Input
                                label="Full Name"
                                placeholder="Enter your name"
                                {...register("name", {
                                    required: true,
                                })}
                            />
                            <Input
                                label="Email"
                                placeholder="Enter your email"
                                type="email"
                                {...register("email", {
                                    required: true,
                                    validate: {
                                        matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                    }
                                })}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="Create a password"
                                {...register("password", {
                                    required: true,
                                })}
                            />
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                                        </svg>
                                        Creating account...
                                    </span>
                                ) : 'Create Account'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup