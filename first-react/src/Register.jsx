import { useState } from "react"
import { Col, Container, Row } from "react-bootstrap"
import { useNavigate } from "react-router"


const Register = () => {

    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")

    const [success, setSuccess] = useState(null)
    const [errMsg, setErrMsg] = useState(null)
    const [loading, setLoading] = useState(false)
    

    const navigate = useNavigate()

    const base_url = "https://training.tamkeen-dev.com/tamkeenstore/public/api"

    const register_url = base_url + "/register"

    function callRegisterApi() {
        setErrMsg(null)
        setLoading(true)

        fetch(register_url, {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }, 
            body: JSON.stringify(
                {
                    // "name": `${fullName}`,
                    "name": fullName,
                    "email": email,
                    "phone": phone
                })
        })
        .then(res=>{
            if(!res.ok) {
                return res.json().then(serverError=>{ throw new Error(serverError.message) })
            }
            return res.json()
        })
        .then(data => {setSuccess(data.data.name)
            localStorage.setItem("phone", data.data.phone)

            setTimeout(()=>{
                navigate('/verify')
            }, 2000)
        })
        .catch(err=>{
            setErrMsg(err.message)
        })
        .finally(() => setLoading(false))
    }


  return (
    <Container>
        <Row>
            <Col lg={4} className="offset-lg-4">

                <h1 className="text-center">Register</h1>
                {success
                    ? <div className="alert alert-success" dir="rtl">مرحباً {success} - تم تسجيلك بنجاح.. انتظر قليلا سوف يتم نقلك لإدخال OTP</div>
                    : <form onSubmit={ (e)=>{
                            e.preventDefault()
                            callRegisterApi()
                        } }>
                            <div className="mt-4">
                                <label htmlFor="fullName">
                                    Full Name
                                </label>
                                <input 
                                    id="fullName" 
                                    type="text" 
                                    className="form-control"
                                    onInput={(e)=>{
                                        setFullName(e.target.value)
                                    }}
                                />
                            </div>
                            <div className="mt-4">
                                <label htmlFor="email">
                                    Email
                                </label>
                                <input id="email" type="email" className="form-control"
                                    onInput={(e)=>{
                                        setEmail(e.target.value)
                                    }}
                                />
                            </div>
                            <div className="mt-4">
                                <label htmlFor="phone">
                                    Phone
                                </label>
                                <input id="phone" type="number" className="form-control"
                                    onInput={(e)=>{
                                        setPhone(e.target.value)
                                    }}
                                />
                            </div>
                                {errMsg && (<div className="alert alert-warning">{errMsg}</div>)}
                            
                            <div>
                                <button className="mt-4 btn btn-primary w-100"
                                    disabled={fullName.length < 5 || email.length < 4 || phone.length !== 10 || loading}
                                >
                                    Create Account
                                </button>
                            </div>
                        </form>
                }
            </Col>
        </Row>
    </Container>
  )
}

export default Register