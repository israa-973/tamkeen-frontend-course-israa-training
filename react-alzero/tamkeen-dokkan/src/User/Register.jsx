import { useState } from "react"

const Register = () => {

    const [name, setName] = useState('')
    const [lastname, setLastName] = useState('')

    
        const callRegiseterAPI = ()=> {
            
            fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept-Language': 'ar',
            },
            body: JSON.stringify({
                name: name, // required. First name
                lastName: lastname, // required. Last name
                email: 'ahmad@example.com', // required. Must be unique
                phone: '0500000000', // required. Login identifier. Must be unique
                governorateId: 1, // required. Comes from the API: governorate id from GET /api/meta (governorates)
                roleId: 1, // required. Comes from the API: role id from GET /api/meta (roles). 1 = customer, 2 = vendor
                gender: 1, // required. 1 = male, 2 = female
                city: 'الرياض', // required
                address: 'حي النخيل، شارع 5', // required
                birthDate: '1995-04-20', // not required, nullable. YYYY-MM-DD
            }),
            })
        }

    

    const handleRegisterForm = (e)=>{
        e.preventDefault()
        callRegiseterAPI()
    }

  return (
    <div>
        <h1 className='font-extrabold text-4xl mb-6'>Create account</h1>

        <div>
            <form onSubmit={handleRegisterForm}>
                <div className="mb-4">
                    <label htmlFor='name' className='flex mb-3 text-gray-600 text-xl'> First name</label>
                    <input 
                        type='text' 
                        placeholder='الاسم الأول' 
                        id="name" 
                        className='flex w-full rounded-lg px-4 py-3 border border-gray-800' 
                        onInput={(e)=>{
                            setName(e.target.value)
                        }}
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor='lastname' className='flex mb-3 text-gray-600 text-xl'> Last name</label>
                    <input 
                        type='text' 
                        placeholder='الكنية' 
                        id="lastname" 
                        className='flex w-full rounded-lg px-4 py-3 border border-gray-800' 
                        onInput={(e)=>{
                            setLastName(e.target.value)
                        }}
                    />
                </div>
                <div className="mb-4">
                    <button className="bg-black text-white px-6 py-5 rounded-lg flex w-full justify-center text-2xl hover:bg-amber-800 duration-200 cursor-pointer">Create Account</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register