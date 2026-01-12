import React, { useState } from 'react'
import { useGlobalState } from '../../Context/Context';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { Spin } from 'antd';

function ProfileBanner1Bttn() {
    const { fullName,email, dob,gender,profession,skills,portfolioLink,country,state,city, zipCode,socialMediaLinks,profileImage,bio, } = useGlobalState();
        const [loading,setLoading]=useState(false)
        
    const id = Cookies.get('id')
   const navigate = useNavigate();
    const handleBtn = async () => {
        setLoading(true)
        try {
            console.log(fullName, email, dob, gender, profession, skills, portfolioLink, socialMediaLinks, country, state, city, zipCode)

            const response = await axios.post('https://hdpicks-main-server.vercel.app/updateUserData', {
                id, name: fullName, city, gender, DOB: dob, country, profileImage: profileImage, addbio: bio, Profession: profession, Skills: skills, PortfolioLink: portfolioLink, SocialMediaLinks: socialMediaLinks,isActive:true
            })
            if(response.data.status===200){
                setLoading(false)
                navigate('/dashboard')
                window.location.reload()
            }

        } catch (error) {
        setLoading(false)
            console.log("ERROR", error.message)
        }finally{
        setLoading(false)
        }
    }
    return (
        <>
            <div className="">
                <button className='btn btn-dark w-100 py-3' onClick={handleBtn}>{loading ? <Spin/>:'Next'}</button>
            </div>
        </>
    )
}

export default ProfileBanner1Bttn