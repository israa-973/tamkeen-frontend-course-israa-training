import { useState } from "react"

const Register = () => {

    const [name, setName] = useState("");
    const [lastName, setlastName] = useState("");

    const handleRegisterForm = (e)=> {
        e.preventDefault()
    }

  return (
    <div>
        <h1 className='font-bold mb-6'>Register</h1>

        <div>
            <form>
                <div>
                    <label htmlFor='name' className="mb-3">First name</label>
                    <input type="text" placeholder='First name' id='firstName' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full'
                    onInput={(e)=>{
                        setName(e.target.value)
                    }}
                    />
                </div>
                <div>
                    <label htmlFor='name' className="mb-3">First name</label>
                    <input type="text" placeholder='First name' id='firstName' className='flex px-6 py-4 border border-gray-400 rounded-lg w-full'
                    onInput={(e)=>{
                        setName(e.target.value)
                    }}
                    />
                </div>
            </form>
            <div className="mb-4"><button className="bg-blak text-white rounded-lg flex justify-center w-full text-2xl hover:bg-blend-color duration-100">Creat Account</button></div>
            <div className="mb-4"><button className="bg-blak text-white rounded-lg flex justify-center w-full text-2xl hover:bg-blend-color duration-100"></button></div>
        </div>
    </div>
  )
}

export default Register