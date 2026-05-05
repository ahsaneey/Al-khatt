import React from 'react'
import { Link,useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from "yup"
import { registerUser } from '../services/authService';
import { toast } from "react-toastify";

function Register() {
    const navigate=useNavigate();
    const formik=useFormik({
        initialValues:{
            name:'',
            email:'',
            password:'',
            confirmPassword:''
        },
        validationSchema:Yup.object({
            name:Yup.string().required('Name is required'),

            email:Yup.string()
              .email("Invalid email format")
              .required('Email is required'),

            password:Yup.string()
            .min(6,'password must be at least 6 character')
            .required('password is required')  ,

            confirmPassword:Yup.string()
            .oneOf([Yup.ref('password'),null], "Password must match")
            .required("confirm password is required")
        }),
        onSubmit:async (values)=>{
            try{
                const {confirmPassword, ...userData}=values;


                const user=await registerUser(values);
               toast.success("Thank you for registering");

                navigate('/login')
            }catch(err){
                alert(err.message)
            }
        }
    })

  return (
  /* Background with solid color or simple gradient - No letters */
  <div className="flex justify-center items-center min-h-screen bg-[#1a2421] px-4 relative overflow-hidden">
    
    {/* Subtle gradient overlay for depth */}
    <div className="absolute inset-0 bg-gradient-to-tr from-black via-[#1a2421] to-[#24332e] z-0"></div>

    <form
      onSubmit={formik.handleSubmit}
      className="z-10 w-full max-w-md bg-white/5 backdrop-blur-2xl p-10 border border-white/10 rounded-2xl shadow-2xl text-center"
    >
      <h2 className="text-4xl font-serif mb-6 text-[#d4c5b3] tracking-wide">
        Create Account
      </h2>

      <div className="space-y-5">
        {/* Name */}
        <div className="text-left">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            {...formik.getFieldProps('name')}
            className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#d4c5b3] transition-colors"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-red-400 text-xs mt-1">{formik.errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="text-left">
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            {...formik.getFieldProps('email')}
            className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#d4c5b3] transition-colors"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-400 text-xs mt-1">{formik.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="text-left">
          <input
            name="password"
            type="password"
            placeholder="Password"
            {...formik.getFieldProps('password')}
            className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#d4c5b3] transition-colors"
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-400 text-xs mt-1">{formik.errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="text-left">
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            {...formik.getFieldProps('confirmPassword')}
            className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#d4c5b3] transition-colors"
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1">{formik.errors.confirmPassword}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-8 border border-[#d4c5b3]/50 text-[#d4c5b3] py-2 rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
      >
        Register
      </button>

      <div className="mt-6 text-gray-400 text-sm">
        Already have an account?
        <Link to="/login" className="ml-2 text-[#d4c5b3] underline underline-offset-4 hover:text-white transition-colors">
          Login
        </Link>
      </div>
    </form>
  </div>
);
}

export default Register;