import { useState } from "react"
import Button from "../components/Button"
import { useLanguage } from "../context/LanguageContext"

const Register = () => {
    const { t } = useLanguage()

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");

    const handleRegisterForm = (e)=> {
        e.preventDefault()
    }

  return (
    <div className="mx-auto w-full max-w-md py-10">
        <h1 className='font-bold mb-6 text-2xl'>{t.signupButton}</h1>

        <div>
            <form onSubmit={handleRegisterForm} className="space-y-4">
                <div>
                    <label htmlFor='firstName' className="mb-1 block text-sm">{t.firstName}</label>
                    <input type="text" placeholder={t.firstName} id='firstName' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full dark:bg-gray-900'
                    value={firstName}
                    onInput={(e)=>{
                        setFirstName(e.target.value)
                    }}
                    />
                </div>
                <div>
                    <label htmlFor='lastName' className="mb-1 block text-sm">{t.lastName}</label>
                    <input type="text" placeholder={t.lastName} id='lastName' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full dark:bg-gray-900'
                    value={lastName}
                    onInput={(e)=>{
                        setLastName(e.target.value)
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
                    <Button type="submit" className="w-full text-2xl">{t.createAccount}</Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register
