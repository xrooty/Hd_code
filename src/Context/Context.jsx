import React from 'react';
import axios from "axios";
import { createContext, useContext, useEffect, useState, useMemo } from "react";
import Cookies from "js-cookie";
const GlobalContext = createContext();
const useGlobalState = () => useContext(GlobalContext);
const GlobalStates = ({ children }) => {
    const [closeSidebar, setCloseSidebar] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [profession, setProfession] = useState('');
    const [skills, setSkills] = useState('');
    const [portfolioLink, setPortfolioLink] = useState('');
    const [linkedIn, setLinkedIn] = useState('');
    const [twitter, setTwitter] = useState('');
    const [instagram, setInstagram] = useState('');
    const [country, setCountry] = useState('');
    const [state, setState] = useState('');
    const [city, setCity] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [bio, setBio] = useState('');
    const [profileImage, setprofileImage] = useState('');
    const [socialMediaLinks, setSocialMediaLinks] = useState([
        { platform: "LinkedIn", url: "" },
        { platform: "Twitter", url: "" },
        { platform: "Instagram", url: "" },
    ]);
    const [username, setUsername] = useState('');
    const [semail, setsEmail] = useState('');
    const [scountry, setsCountry] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [dataFromLS, setDataFromLS] = useState('');
    const [homeBannerSearchbarFilteration, setHomeBannerSearchbarFilteration] = useState("Photos");
    const [userData, setUserData] = useState([]);
    const [imageSize, setImageSize] = useState('');
    const [imageType, setImageType] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [category, setCategory] = useState('');
    const [subCategories, setSubCategories] = useState([]);
    const [selectedSubCategory, setSelectedSubCategory] = useState('');
    const [subSubCategories, setSubSubCategories] = useState([]);
    const [selectedSubSubCategory, setSelectedSubSubCategory] = useState('');
    const [selectPlan, setSelectPlan] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [expireDate, setExpireDate] = useState('');
    const [zipFolder, setZipFolder] = useState([]);
    const [zipFolderUrl,setZipFolderUrl]=useState('');
    const [termsChecked, setTermsChecked] = useState(false);
    const [contentChecked, setContentChecked] = useState(false);
    const [keywords, setKeywords] = useState([]);
    const [firseBaseFIlesStorage, setFIrebaseFilesdtorage] = useState([]);
    const [imageData, setImageData] = useState([]);
    
    const id = Cookies.get("id");

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const response = await axios.post('https://hdpicks-main-server.vercel.app/getSignleUserData', { id });
                setUserData(response.data.data);
            } catch (error) {
                console.error("Error fetching user data", error);
            }
        };

        fetchData();
    }, [id]);  
    const contextValue = useMemo(() => ({
        closeSidebar, setCloseSidebar,
        fullName, setFullName,
        email, setEmail,
        dob, setDob,
        gender, setGender,
        profession, setProfession,
        skills, setSkills,
        portfolioLink, setPortfolioLink,
        linkedIn, setLinkedIn,
        twitter, setTwitter,
        instagram, setInstagram,
        country, setCountry,
        state, setState,
        city, setCity,
        zipCode, setZipCode,
        bio, setBio,
        socialMediaLinks, setSocialMediaLinks,
        profileImage, setprofileImage,
        username, setUsername,
        semail, setsEmail,
        scountry, setsCountry,
        mobile, setMobile,
        password, setPassword,
        confirmPassword, setConfirmPassword,
        dataFromLS, setDataFromLS,
        homeBannerSearchbarFilteration, setHomeBannerSearchbarFilteration,
        userData,
        imageSize, setImageSize,
        imageType, setImageType,
        imageUrl, setImageUrl,
        category, setCategory,
        subCategories, setSubCategories,
        selectedSubCategory, setSelectedSubCategory,
        subSubCategories, setSubSubCategories,
        selectedSubSubCategory, setSelectedSubSubCategory,
        selectPlan, setSelectPlan,
        title, setTitle,
        description, setDescription,
        expireDate, setExpireDate,
        zipFolder, setZipFolder,
        zipFolderUrl,setZipFolderUrl,
        keywords, setKeywords,
        termsChecked, setTermsChecked,
        contentChecked, setContentChecked,
        firseBaseFIlesStorage, setFIrebaseFilesdtorage,
        imageData, setImageData,
    }), [closeSidebar, fullName, email, dob, gender, profession, skills, portfolioLink, linkedIn, twitter, instagram, country, state, city, zipCode, bio, profileImage, socialMediaLinks, username, semail, scountry, mobile, password, confirmPassword, dataFromLS, homeBannerSearchbarFilteration, userData, imageSize, imageType, imageUrl, category, subCategories, selectedSubCategory, subSubCategories, selectedSubSubCategory, selectPlan, title, description, expireDate, zipFolder, keywords, termsChecked, contentChecked, firseBaseFIlesStorage, imageData]);

    return <GlobalContext.Provider value={contextValue}>
        {children}
    </GlobalContext.Provider>;
}

export { GlobalStates, useGlobalState };
