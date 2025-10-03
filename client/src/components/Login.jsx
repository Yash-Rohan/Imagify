import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from 'framer-motion'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [state, setState] = useState('Login')
  const { setShowLogin, backendUrl, setToken, setUser, setCredit } = useContext(AppContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    // Client-side validation
    if (state === 'Login') {
      if (!email || !password) {
        toast.error('Please fill all fields')
        return
      }
    } else {
      if (!name || !email || !password) {
        toast.error('Please fill all fields')
        return
      }
    }

    try {
      if (state === 'Login') {
        const { data } = await axios.post(
          `${backendUrl}/api/user/login`,
          { email, password },
          { withCredentials: true }
        )

        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          setCredit(data.user.creditBalance)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
          navigate('/')
        } else {
          toast.error(data.message || 'Login failed')
        }
      } else {
        const { data } = await axios.post(
          `${backendUrl}/api/user/register`,
          { name, email, password },
          { withCredentials: true }
        )

        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          setCredit(data.user.creditBalance)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
          navigate('/')
        } else {
          toast.error(data.message || 'Registration failed')
        }
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || 'Something went wrong')
      } else {
        toast.error('Network error. Please try again.')
      }
    }
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className='fixed top-0 left-0 w-screen h-screen z-50 backdrop-blur-sm 
    bg-black/30 flex justify-center items-center'>
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0.2, y: 50 }}
        transition={{ duration: 0.3 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='relative bg-white p-10 rounded-xl text-slate-500 w-[90%] max-w-md'
      >
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>
          {state}
        </h1>
        <p className='text-sm text-center mb-4'>
          Welcome back! Please sign in to continue
        </p>

        {state !== 'Login' && (
          <div className='border px-6 py-3 flex items-center gap-2 rounded-full mt-4'>
            <img src={assets.user_icon} alt='' />
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type='text'
              className='outline-none text-sm flex-1'
              placeholder='Full Name'
              required
            />
          </div>
        )}

        <div className='border px-6 py-3 flex items-center gap-2 rounded-full mt-4'>
          <img src={assets.email_icon} alt='' />
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type='email'
            className='outline-none text-sm flex-1'
            placeholder='Email id'
            required
          />
        </div>

        <div className='border px-6 py-3 flex items-center gap-2 rounded-full mt-4'>
          <img src={assets.lock_icon} alt='' />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type='password'
            className='outline-none text-sm flex-1'
            placeholder='Password'
            required
          />
        </div>

        <p className='text-sm text-blue-600 my-4 cursor-pointer'>
          Forgot password?
        </p>

        <button
          type='submit'
          className='bg-blue-600 w-full text-white py-2 rounded-full 
          hover:scale-[1.02] transition-all'
        >
          {state === 'Login' ? 'Login' : 'Create Account'}
        </button>

        {state === 'Login' ? (
          <p className='mt-5 text-center'>
            Don't have an account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Sign up')}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className='mt-5 text-center'>
            Already have an account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Login')}
            >
              Login
            </span>
          </p>
        )}

        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          alt=''
          className='absolute top-5 right-5 cursor-pointer'
        />
      </motion.form>
    </div>
  )
}

export default Login