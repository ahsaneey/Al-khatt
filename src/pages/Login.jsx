import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../services/authService";

function Login() {
    const navigate=useNavigate();

    const formik=useFormik({
        initialValues:{
            email:'',
            password:''
        },

        validationSchema:Yup.object({
            email:Yup.string()
            .email('Invalid email format')
            .required('Email is required'),

            password:Yup.string().required('password is required')
        }),
        onSubmit:async(values)=>{
            try{
                const user= await loginUser(values.email,values.password);

                alert(`Welcome back to Al-khatt',${user.name}!`);
                navigate('/');
            }catch(err){
                alert(err.message)
            }
        }
    })
    console.log(formik)
  return (
    /* Background matches the deep teal/smoky tones of your hero image */
    <div className="flex justify-center items-center min-h-screen bg-[#1a2421] px-4 relative overflow-hidden">
      {/* Subtle overlay to mimic the smoke effect in al-khatt.jpg */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"></div>

      <form
        onSubmit={formik.handleSubmit}
        className="z-10 w-full max-w-md bg-white/5 backdrop-blur-md p-10 border border-white/10 rounded-2xl shadow-2xl text-center"
      >
        <h2 className="text-4xl font-serif mb-6 text-[#d4c5b3] tracking-wide">Login</h2>

        <div className="space-y-5">
          {/* Email */}
          <div className="text-left">
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-[#d4c5b3] transition-colors"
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
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-[#d4c5b3] transition-colors"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.password}</p>
            )}
          </div>
        </div>

        {/* Button matches the 'Logout' button style in your header */}
        <button
          type="submit"
          className="w-full mt-8 border border-[#d4c5b3]/50 text-[#d4c5b3] py-2 rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
        >
          Enter Studio
        </button>

        <div className="mt-6 text-gray-400 text-sm">
          Don't have an account?
          <Link to="/register" className="ml-2 text-[#d4c5b3] underline underline-offset-4 hover:text-white transition-colors">
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;