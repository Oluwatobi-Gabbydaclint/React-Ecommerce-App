import { useState } from "react"
import { useForm } from "react-hook-form"

export default function Auth() {
    const [mode, setmode] = useState("signup")
    const {register, handleSubmit, formState: {errors}} = useForm()


    function onSubmit() {
        alert("signed up.")
    }

    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    <h1 className="page-title"> {mode === "signup" ? "Sign Up" : "Log In" } </h1>
                        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                            <div className="form-group">
                                <label className="form-label" htmlFor="email"> Email</label>
                                <input className="form-input" type="email" id="email" 
                                {...register('email', {required: "Email is required."})}/>
                                {errors.email && (
                                    <span className="form-error">{errors.email.message}</span>
                                )
                                }
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="password"> Password</label>
                                <input className="form-input" type="password" id="password" 
                                {...register('password', {required: "Password is required.",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters..",
                                    },
                                    maxLength: {
                                        value: 12,
                                        message: "Password must not exceed 12 characters.."
                                    },
                                })}/>
                                {errors.password && (
                                    <span className="form-error">{errors.password.message}</span>
                                )
                                }
                            </div>
                            <button type="submit" className="btn btn-primary btn-large"> {mode == "signup" ? "Sign Up" : "Log In" } </button>
                        </form>

                        <div className="auth-switch">
                           {mode ==="signup" ?
                            (<p> Already have an account? <span className="auth-link" onClick={() => setmode("login")}>Login</span> </p>) 
                            : (<p> Don't have an account? <span className="auth-link" onClick={() => setmode("signup")}>Sign Up</span> </p>)}

                        </div>

                </div>

            </div>
        </div>
    )
}
