import React, { useState } from 'react';
import './UploadBanner1.css';
import axios from 'axios';
import UploadBanner1ImageCompo from '../UploadBanner1ImageCompo/UploadBanner1ImageCompo';
import { useGlobalState } from '../../Context/Context';
import UploadBtn from '../UploadBtn/UploadBtn';
import { message, Spin } from 'antd';
import { Link } from 'react-router-dom';

function UploadBanner1() {
    const { category, setCategory,
        subCategories, setSubCategories,
        selectedSubCategory, setSelectedSubCategory,
        subSubCategories, setSubSubCategories,
        selectedSubSubCategory, setSelectedSubSubCategory,
        selectPlan, setSelectPlan,
        title, setTitle,
        description, setDescription, setZipFolder, setZipFolderUrl, termsChecked, setTermsChecked,
        contentChecked, setContentChecked, keywords, setKeywords } = useGlobalState();
    const [loading, setLoading] = useState(false)
    const subCategoryOptions = {
        image: ['Seasons', 'Car', 'Animals', 'Transportation', 'Architecture', 'Education', 'Workspaces', 'Family', 'Holidays & Celebrations', 'Music & Dance', 'Lifestyle', 'Religion & Spirituality', 'Science & Medicine', 'Real Estate', 'Fantasy & Surreal', 'Historical', 'Business & Work', 'City & Architecture', 'Education & Learning', 'Technology & Innovation', 'Nature & Landscapes', 'Sports & Action', 'Travel & Adventure', 'coffe cup', 'Swedding invitation', 'Celebraty', 'Characters', 'Wallpaper', 'Nature', 'People', 'Fashion', ''],
        video: ['Backgrounds and others', 'Nature', 'Travel and places', 'Business and technology', 'People and emotions', 'Events', 'Food and drinks', 'Sports'],
        psd: ['Stationery', 'Logos', 'Social media', 'Greeting cards', 'Flyers', 'Business cards', 'Posters', 'Invitation cards', 'Banners'],
        vector: ['instagram mockup', 'Seasonal Illustrations', 'Emojis & Icons', 'Food & Beverage', 'Business & Finance ', 'Fitness & Health', 'Weather Icons ', 'Travel Icons ', 'Social Media Icons', 'Flower Patterns', 'Wedding Elements', 'Geometric Shapes', 'Science & Research', 'Cosmos', 'Flags', 'Eco & Environment'],
        mockups: ['apple', 'devices', 'digital', 'social media',"other"],
        templates: ['instagram mockup',"other"]
    };

    const subSubCategoryOptions = {
        'Seasonal Illustrations': ['Halloween', 'Christmas', 'Easter'],
        'Emojis & Icons': ['Emoticons', 'Reaction Icons'],
        'Food & Beverage': ['Fruits', 'Vegetables', 'Drinks'],
        Seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
        Animals: ['Pets', 'Wildlife', 'Birds', 'Sea Creatures'],
        Transportation: ['Cars', 'Planes', 'Bikes', 'Ships'],
        Architecture: ['Interiors', 'Exteriors', 'Landmarks'],
        Education: ['Students', 'Books', 'Schools', 'Graduation'],
        Workspaces: ['Desks', 'Offices', 'Home Offices', 'Coworking Spaces'],
        Family: ['Parents', 'Children', 'Siblings', 'Generations'],
        'Holidays & Celebrations': ['Christmas', 'New Year', 'Birthdays'],
        'Music & Dance': ['Instruments', 'Concerts', 'Performances'],
        Lifestyle: ['Hobbies', 'Daily Life', 'Relaxation', 'Wellness'],
        'Religion & Spirituality': ['Churches', 'Temples', 'Meditation', 'Symbols'],
        'Science & Medicine': ['Research', 'Equipment', 'Healthcare'],
        'Real Estate': ['Interiors', 'Exteriors', 'Homes', 'Buildings'],
        'Fantasy & Surreal': ['Magic', 'Dreams', 'Myths'],
        Historical: ['Antique', 'Vintage', 'Old Photographs'],
        Nature: ['Landscapes', 'Wildlife', 'Plants', 'Weather'],
        apple: ['Iphone mockups', 'Macbook mockups', 'Ipad mockups', 'Imac mockups', 'apple watch mockups'],
        devices: ['laptop mockups', 'phone mockups', 'computer mockups', 'android mockups', 'desktop mockups', 'ebook mockups', 'tv mockups', 'tablet mockups'],
        digital: ['website mockups', 'app mockups', 'banner mockups', 'ui mockups', 'cd mockups', 'vinyl mockups', 'digital mockups', 'digital mockups', 'browser mockups'],
        'social media': ['instagram mockup', 'instagram post mockup', 'social media mockups', 'facebook post mockups', 'twitter mockups']

    };

    const handleCategoryChange = (event) => {
        const selectedCategory = event.target.value;
        setCategory(selectedCategory);
        if (subCategoryOptions[selectedCategory]) {
            setSubCategories(subCategoryOptions[selectedCategory]);
        } else {
            setSubCategories([]);
        }
        setSelectedSubCategory('');
        setSubSubCategories([]);
        setSelectedSubSubCategory('');
    };

    const handleSubCategoryChange = (event) => {
        const selectedSubCategory = event.target.value;
        setSelectedSubCategory(selectedSubCategory);
        if (subSubCategoryOptions[selectedSubCategory]) {
            setSubSubCategories(subSubCategoryOptions[selectedSubCategory]);
        } else {
            setSubSubCategories([]);
        }

        setSelectedSubSubCategory('');
    };

    const handleSubSubCategoryChange = (event) => {
        const selectedSubSubCategory = event.target.value;
        setSelectedSubSubCategory(selectedSubSubCategory);
    };
    ;

    const handleTermsChange = () => {
        setTermsChecked(!termsChecked);
    };

    const handleContentChange = () => {
        setContentChecked(!contentChecked);
    };
    const handleZipFolders = async (file) => {
        setLoading(true)
        if (!file) return;
        console.log(file)

        const formData = new FormData();
        formData.append('file', file);
        // https://hspiks-image-server.vercel.app
        // http://localhost:4005
        try {
            const response = await axios.post("https://hspiks-image-server.vercel.app/uploadZip", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setZipFolderUrl(response.data.url)
            setZipFolder(response.data)
        } catch (error) {
            setLoading(false)
            setZipFolder("")
            message.error("Error uploading file due to large file size", error.message)
            console.error("Error uploading file:", error.message);
        } finally {
            setLoading(false)
        }
    };

    const addKeyword = () => {
        if (title.trim() && !keywords.includes(title.trim())) {
            setKeywords([...keywords, title.trim()]);
            setTitle('');
        }
    };

    const deleteKeyword = (index) => {
        const newKeywords = keywords.filter((_, i) => i !== index);
        setKeywords(newKeywords);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addKeyword();
        }
    };

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-12">
                        <UploadBanner1ImageCompo />
                    </div>
                    <div className="col-lg-6 col-md-12">
                        <div className="py-5">
                            <div>
                                <div className="mb-3">
                                    <label htmlFor="categorySelect" className="form-label fw-semibold">Select Category</label>
                                    <select
                                        className="form-select py-3"
                                        id="categorySelect"
                                        onChange={handleCategoryChange}
                                        value={category}
                                    >
                                        <option value="" disabled>Select Category</option>
                                        <option value="image">Image</option>
                                        <option value="video">Video</option>
                                        <option value="vector">Vector</option>
                                        <option value="psd">PSD</option>
                                        <option value="Ai images">AI Images</option>
                                        <option value="icon">Icon</option>
                                        <option value="templates">Templates</option>
                                        <option value="mockups">Mockups</option>
                                        <option value="nfts">Nfts</option>
                                    </select>
                                </div>
                                {subCategories.length > 0 && (
                                    <div className="mb-3">
                                        <label htmlFor="subCategorySelect" className="form-label fw-semibold">Select Sub-Category</label>
                                        <select
                                            className="form-select py-3"
                                            id="subCategorySelect"
                                            onChange={handleSubCategoryChange}
                                            value={selectedSubCategory}
                                        >
                                            <option value="" disabled>Select Sub-Category</option>
                                            {subCategories.map((subCategory, index) => (
                                                <option key={index} value={subCategory}>{subCategory}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                                {['video', 'image', 'psd'].includes(category) && subSubCategories.length > 0 && (
                                    <div className="mb-3">
                                        <label htmlFor="subSubCategorySelect" className="form-label fw-semibold">Select Sub-Sub-Category</label>
                                        <select
                                            className="form-select py-3"
                                            id="subSubCategorySelect"
                                            onChange={handleSubSubCategoryChange}
                                            value={selectedSubSubCategory}
                                        >
                                            <option value="" disabled>Select Sub-Sub-Category</option>
                                            {subSubCategories.map((subSubCategory, index) => (
                                                <option key={index} value={subSubCategory}>{subSubCategory}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                                <div className="mb-3">
                                    <label htmlFor="titleInput" className="form-label fw-semibold">Title</label>
                                    <input type="text" onChange={(e) => { setTitle(e.target.value) }} className="form-control py-3" id="titleInput" placeholder="Enter title" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="descriptionInput" className="form-label fw-semibold">Description</label>
                                    <textarea onChange={(e) => { setDescription(e.target.value) }} value={description} className="form-control py-3" id="descriptionInput" placeholder="Enter description" />
                                </div>
                                <div className="mb-3">
                                    <div className="">
                                        <label htmlFor="titleInput" className="form-label fw-semibold">
                                            Add Keywords (at least 5 keywords)
                                        </label>
                                        <div className="d-flex align-items-center" style={{ gap: "0px 20px" }} >
                                            <input
                                                type="text"
                                                onChange={(e) => setTitle(e.target.value)}
                                                onKeyPress={handleKeyPress}
                                                className="form-control py-3"
                                                id="titleInput"
                                                placeholder="Keywords"
                                            />
                                            <button onClick={addKeyword} className="btn btn-primary mt-2 py-3">
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                    <div className="d-flex flex-wrap" style={{ gap: "0px 3px" }}>
                                        {keywords?.map((keyword, index) => (
                                            <div className="" key={index}>
                                                <button className='btn btn-outline-secondary'> {keyword} <span onClick={() => deleteKeyword(index)}><i className="fa-solid fa-xmark ms-2"></i></span> </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Plan Selection */}
                                <div className="mb-3">
                                    <label htmlFor="planSelect" className="form-label fw-semibold">Select Plan</label>
                                    <select
                                        className="form-select py-3"
                                        id="planSelect"
                                        value={selectPlan}
                                        onChange={(e) => { setSelectPlan(e.target.value) }}
                                    >
                                        <option value="" disabled>Select Plan</option>
                                        <option value="Free">Free</option>
                                        <option value="Premium">Premium</option>
                                    </select>
                                </div>
                                {/* <UploadZipFolder/> */}
                                {['vector', 'psd', 'templates', 'mockups'].includes(category) && (
                                    <div className="mb-3">
                                        <label htmlFor="zipFileInput" className="form-label fw-semibold">Upload Zip File</label>
                                        <input
                                            type="file"
                                            id="zipFileInput"
                                            className="form-control py-3"
                                            accept=".zip"
                                            onChange={(e) => handleZipFolders(e.target.files[0])}
                                        />
                                        {loading ? <Spin /> : ""}
                                    </div>
                                )}
                                <div className="terms-container">
                                    <div className="terms-item" onClick={handleTermsChange}>
                                        <input
                                            type="checkbox"
                                            checked={termsChecked}
                                            readOnly
                                        />
                                        <p>
                                            <Link className='text-primary text-decoration-underline' to={'/termsandcondition'}>Terms and Conditions</Link>, No copyrighted content allowed
                                        </p>
                                    </div>
                                    <div className="terms-item" onClick={handleContentChange}>
                                        <input
                                            type="checkbox"
                                            checked={contentChecked}
                                            readOnly
                                        />
                                        <p>If you wish to upload any content related to a restricted area or person, please provide a permission letter from the relevant department or individual.</p>
                                    </div>
                                </div>
                                <UploadBtn />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );


}

export default UploadBanner1;
