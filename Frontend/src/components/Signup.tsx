import type { FormEvent } from "react";
import { Link } from "react-router";
import type { FieldErrors, UseFormRegister, UseFormSetError } from "react-hook-form";
import type { User } from "../pages/Signuppage";
import { LoaderCircle } from "lucide-react";
import InputComponent from "./PasswordInput";

type Props = {
  register: UseFormRegister<User>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  setError: UseFormSetError<User>
  errors: FieldErrors<User>
  isSubmitting: boolean;
  succesMessage: string;
}
function Signup({ register, handleSubmit, errors, isSubmitting, succesMessage }: Props): React.ReactNode {

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-gray-50 shadow-sm">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">Create your free account</h2>
          <p className="mt-1 text-sm text-gray-400">
            Signup to Docverse
          </p>
          {succesMessage !== '' ? (<p className="text-green-400 p-2">{succesMessage}</p>) : ''}
        </div>
        <form className="mt-6 space-y-3.5" onSubmit={handleSubmit}>
          {/* Name */}
          <InputComponent
            label="Name"
            autoComplete="off"
            id="name"
            type="text"
            {...register("name")}
            placeholder="John Doe"
          />
          {/* Email */}
          {errors.name && (<div className="text-red-400 text-sm mt-1">{errors.name.message}</div>)}
          <InputComponent
            label="Email"
            id="email"
            type="email"
            {...register("email")}
            placeholder="Enter your email"
          />
          {errors.email && (<div className="text-red-400 text-sm mt-1">{errors.email.message}</div>)}

          {/* Password */}
          <InputComponent
            label="Password"
            id="password"
            type="email"
            button={true}
            {...register("password")}
            placeholder="Enter your email"
          />
          {errors.password && (<div className="text-red-400 text-sm mt-1">{errors.password.message}</div>)}
          {errors.root?.serverError.message && <p className="text-red-400 text-sm mt-1">{errors.root?.serverError.message}</p>}

          <div>
            <button
              type="submit"
              className="w-full justify-items-center mt-4 rounded-xl bg-primary px-4 py-2 text-white font-medium shadow hover:transition duration-300 ease-linear text-shadow-2xs hover:bg-indigo-500 cursor-pointer"
            >
              {isSubmitting ?
                <LoaderCircle className="animate-spin" />
                : "Sign up"}
            </button>
          </div>

          {/* Footer */}
          <span className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to={'/login'} className="text-primary hover:underline">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  )
}

export default Signup
