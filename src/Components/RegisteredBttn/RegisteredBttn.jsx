import axios from 'axios'
import React, { useState } from 'react'
import { useGlobalState } from '../../Context/Context'
import { message, Spin } from 'antd'
import { useNavigate } from 'react-router-dom'

import Cookies from 'js-cookie'

function RegisteredBttn() {
    const { username, setUsername,
        semail, setsEmail,
        mobile, setMobile,
        password, setPassword,
        setConfirmPassword, } = useGlobalState();
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const handleBttn = async () => {
        setLoading(true)
        try {
            
            const response = await axios.post('https://hdpicks-main-server.vercel.app/signup', {
                name: username, email: semail, password, phone: mobile
            });
            console.log(response.data.token.token)
            console.log(response.data.id)
            if (response.status === 200) {
                message.success("Signup Successsfully")
                setLoading(false)
                const obj = { name: username, email: semail, phone: mobile }
                Cookies.set("id", response.data.id, { expires: 365 * 20 });
                Cookies.set("token", response.data.token.token, { expires: 365 * 20 });
                localStorage.setItem('informationData', JSON.stringify(obj));
                navigate('/')
                window.location.reload()
            }
            setUsername('');
            setsEmail('');
            setConfirmPassword('');
            setPassword("");
            setMobile("")
        } catch (error) {
            if (error.status === 400) {
                setLoading(false)
                message.error("Account Already exist")
            }
        } finally {
            setLoading(false)
        }
    }
    return (
        <button className="btn w-100 py-2 text-white fw-semibold" onClick={handleBttn} style={{ backgroundColor: "#58207e" }} type="submit">
            {loading ? <Spin /> : "REGISTER"}
        </button>
    )
}

export default RegisteredBttn