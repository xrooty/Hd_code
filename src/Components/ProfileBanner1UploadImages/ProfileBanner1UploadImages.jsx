import React, { useState } from 'react';
import img1 from '../../assets/user.png';
import axios from 'axios';
import ImgCrop from 'antd-img-crop';
import { useGlobalState } from '../../Context/Context';

function ProfileBanner1UploadImages() {
    const {profileImage, setprofileImage}=useGlobalState()
    const [loading, setLoading] = useState(false); 
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return; 

        const formData = new FormData();
        formData.append('file', file);

        setLoading(true);  
        try {
            const response = await axios.post('https://hspiks-image-server.vercel.app/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setprofileImage(response.data.url) 
        } catch (error) {
            console.error('Error uploading image:', error);
        } finally {
            setLoading(false);  
        }
    };

    return (
        <>
        <ImgCrop rotationSlider>
        <div className="d-flex justify-content-center">
            <input type="file" className="d-none" id="image" onChange={handleImageUpload} />
            <label htmlFor="image" className="border d-flex justify-content-center align-items-center" style={{ width: "160px", height: "160px", borderRadius: "50%", position: "relative" }}>
                {loading ? (
                    <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
                        <span className="visually-hidden">Loading...</span>
                    </div>
                ) : (
                    <img
                        src={profileImage || img1} // Display the uploaded image if available, otherwise display the default image
                        className="img-fluid"
                        style={{ objectFit: "cover", width: "100%", height: "100%",borderRadius:"50%" }}
                        alt="User"
                    />
                )}
            </label>
        </div>
        </ImgCrop>
        </>
    );
}

export default ProfileBanner1UploadImages;
