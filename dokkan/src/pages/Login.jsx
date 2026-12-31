import { useState } from "react"
import Button from "../components/Button"
import { useLanguage } from "../context/LanguageContext"

const Login = () => {
    const { t } = useLanguage()

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLoginForm = (e)=> {
        e.preventDefault()
    }

  return (
    <div className="mx-auto w-full max-w-md py-10">
        <h1 className='font-bold mb-6 text-2xl'>{t.loginButton}</h1>

        <div>
            <form onSubmit={handleLoginForm} className="space-y-4">
                <div>
                    <label htmlFor='email' className="mb-1 block text-sm">{t.email}</label>
                    <input type="email" placeholder={t.email} id='email' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full dark:bg-gray-900'
                    value={email}
                    onInput={(e)=>{
                        setEmail(e.target.value)
                    }}
                    />
                </div>
                <div>
                    <label htmlFor='password' className="mb-1 block text-sm">{t.password}</label>
                    <input type="password" placeholder={t.password} id='password' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full dark:bg-gray-900'
                    value={password}
                    onInput={(e)=>{
                        setPassword(e.target.value)
                    }}
                    />
                </div>
                <div className="mb-4">
                    <Button type="submit" className="w-full text-2xl">{t.loginButton}</Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login
