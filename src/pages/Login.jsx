import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../services/authService";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { fetchCartFromServer } from "../redux/cartSlice";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const from = location.state?.from?.pathname || "/";
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email format").required("Required"),
      password: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        const user = await loginUser(values.email, values.password);

        if (user.role === "admin") {
          localStorage.setItem("adminUser", JSON.stringify(user));
        } else {
          localStorage.setItem("customerUser", JSON.stringify(user));
          await dispatch(fetchCartFromServer(user.id));
        }

        Swal.fire({
          title: "Welcome Back!",
          text: `Al-Khatt studio is ready for you, ${user.name}`,
          icon: "success",
          background: "#1a2421",
          color: "#d4c5b3",
          confirmButtonColor: "#d4c5b3",
          confirmButtonText: "Enter Studio",
        }).then(() => {
          if (user.role === "admin") {
            navigate("/admin", { replace: true });
          } else {
            navigate(from, { replace: true });
          }
          window.location.reload();
        });
      } catch (err) {
        console.error("Login failed:", err);
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: err.message || "Invalid Email or Password",
          background: "#1a2421",
          color: "#d4c5b3",
        });
      }
    },
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#1a2421] px-4">
      <form
        onSubmit={formik.handleSubmit}
        className="z-10 w-full max-w-md bg-white/5 backdrop-blur-md p-10 border border-white/10 rounded-2xl shadow-2xl text-center"
      >
        <h2 className="text-4xl font-serif mb-6 text-[#d4c5b3]">Login</h2>

        <div className="space-y-5">
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="w-full p-3 bg-transparent border-b border-white/20 text-white outline-none focus:border-[#d4c5b3]"
            {...formik.getFieldProps("email")}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-400 text-xs text-left">{formik.errors.email}</p>
          )}

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-transparent border-b border-white/20 text-white outline-none focus:border-[#d4c5b3]"
            {...formik.getFieldProps("password")}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-400 text-xs text-left">{formik.errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full mt-8 border border-[#d4c5b3]/50 text-[#d4c5b3] py-2 rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all uppercase tracking-widest text-sm cursor-pointer"
        >
          Enter Studio
        </button>

        <div className="mt-6 text-gray-400 text-sm">
          Don't have an account?
          <Link to="/register" className="ml-2 text-[#d4c5b3] underline">Register</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;