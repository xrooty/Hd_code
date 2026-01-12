import React, { useState } from 'react';
import Cookies from 'js-cookie';
import { useGlobalState } from '../../Context/Context';
import axios from 'axios';
import { message, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';

function UploadBtn() {
    const {
        category,
        setCategory,
        selectedSubCategory,
        setSelectedSubCategory,
        selectedSubSubCategory,
        setSelectedSubSubCategory,
        selectPlan,
        setSelectPlan,
        title,
        setTitle,
        description,
        setDescription,
        imageSize,
        setImageSize,
        imageType,
        setImageType,
        imageUrl,
        setImageUrl,
        expireDate,
        zipFolder,
        setZipFolder,
        zipFolderUrl,
        termsChecked,
        setTermsChecked,
        contentChecked,
        setContentChecked,
        keywords,
        setKeywords,
        imageData,
    } = useGlobalState();
    const [loading, setLoading] = useState(false)

    const id = Cookies.get('id');
    const navigate = useNavigate();

    const handleUpload = async () => {
        console.log(zipFolder)
        setLoading(true)
        if (!category) {
            setLoading(false)
            return message.error("Please Select Category")
        }
        if (!keywords) {
            setLoading(false)
            return message.error("Please Enter Keywords")
        }
        if (!selectPlan) {
            setLoading(false)
            return message.error("Please Select Plan")
        }
        if (!imageUrl) {
            setLoading(false)
            return message.error("Please Upload Image")
        }
        try {
            const response = await axios.post('https://hdpicks-main-server.vercel.app/saveImages', {
                imagesize: imageSize,
                imagetype: imageType,
                imageUrl: imageUrl,
                userId: id,
                category: category,
                subcategory: selectedSubCategory,
                subsubcategory: selectedSubSubCategory,
                title: title,
                description: description,
                freePremium: selectPlan,
                expireimagedate: expireDate,
                zipfolder: zipFolder,
                termsConditions: termsChecked,
                permissionLetter: contentChecked,
                keywords: keywords,
                imageData: imageData,
                zipfolderurl: zipFolderUrl
            });
            if (response.data.status === 200) {
                setLoading(false)
                message.success('Picture upload successful');
                resetForm();
                navigate('/dashboard');
            } else {
                setLoading(false)
                message.error('Upload failed, please try again.');
            }
        } catch (error) {
            setLoading(false)
            console.log("ERROR", error.message);
            message.error('An error occurred while uploading. Please try again.');
        }
    };

    const resetForm = () => {
        setCategory('');
        setDescription('');
        setImageSize('');
        setImageUrl('');
        setImageType('');
        setSelectPlan('');
        setSelectedSubCategory('');
        setSelectedSubSubCategory('');
        setTitle('');
        setZipFolder('');
        setTermsChecked(false);
        setContentChecked(false);
        setKeywords([])
    };

    return (
        <>
            <button
                type="button"
                className="btn btn-primary w-100 py-3 fw-semibold mt-3"
                onClick={handleUpload}
                disabled={!termsChecked || !contentChecked}
            >
                {loading ? <Spin /> : "Upload"}
            </button>
        </>
    );
}

export default UploadBtn;
