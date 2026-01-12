import React from 'react';
import { useGlobalState } from '../../Context/Context';
import ProfileBanner1Bttn from '../ProfileBanner1Bttn/ProfileBanner1Bttn';
import ProfileBanner1UploadImages from '../ProfileBanner1UploadImages/ProfileBanner1UploadImages';

function ProfileBanner1() {
    // States for each input field
    const { fullName, setFullName,
        email, setEmail,
        dob, setDob,
        gender, setGender,
        profession, setProfession,
        skills, setSkills,
        portfolioLink, setPortfolioLink,
        country, setCountry,
        state, setState,
        city, setCity,
        zipCode, setZipCode, bio, setBio, socialMediaLinks, setSocialMediaLinks, } = useGlobalState();

    const countries = [
        "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia",
        "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin",
        "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
        "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia",
        "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica",
        "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
        "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece",
        "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India",
        "Indonesia", "Iran", "Iraq", "Ireland", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya",
        "Kiribati", "Korea (North)", "Korea (South)", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
        "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives",
        "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco",
        "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand",
        "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea",
        "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis",
        "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia",
        "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia",
        "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan",
        "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan",
        "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
        "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
    ];



    // Handle input changes and update the specific link
    const handleLinkChange = (index, newUrl) => {
        const updatedLinks = socialMediaLinks.map((link, i) =>
            i === index ? { ...link, url: newUrl } : link
        );
        setSocialMediaLinks(updatedLinks);
    };

    return (
        <>
            <div className="container py-5">
                <div className="mb-3 d-flex " style={{gap:"0px 10px"}}>
                    <button className='btn btn-light' onClick={() => { window.history.back() }}><i className="fa-solid fa-arrow-left"></i></button>
                    <h3 className='fw-bold'>Complete Profile</h3>
                </div>
                <div className="row" style={{ gap: "30px 0px" }}>
                    <div className="col-md-4">
                        <div className="border rounded-3 py-4 px-3">
                            <ProfileBanner1UploadImages />
                            <div className="mt-4">
                                <p>Add Bio</p>
                                <textarea rows={5} className='form-control' placeholder='Short bio about yourself (max 150 characters)' value={bio} onChange={(e) => { setBio(e.target.value) }}></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="border rounded-3 p-4">
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <p>Full Name</p>
                                    <div className="form-floating">
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="floatingFullName"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Full Name"
                                        />
                                        <label htmlFor="floatingFullName">Full Name</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Email</p>
                                    <div className="form-floating">
                                        <input
                                            type="email"
                                            className="form-control"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Email"
                                        />
                                        <label>Email</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Date of Birth</p>
                                    <div className="form-floating">
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={dob}
                                            onChange={(e) => setDob(e.target.value)}
                                            placeholder="Date of Birth"
                                        />
                                        <label>Date of Birth</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Gender</p>
                                    <div className="form-floating">
                                        <select
                                            className="form-select"
                                            value={gender}
                                            onChange={(e) => setGender(e.target.value)}
                                        >
                                            <option value="" disabled>Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <label>Gender</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Profession</p>
                                    <div className="form-floating">
                                        <select
                                            className="form-select"
                                            value={profession}
                                            onChange={(e) => setProfession(e.target.value)}
                                            aria-label="Profession"
                                        >
                                            <option value="" disabled>Select Profession</option>
                                            <option value="web_developer">Web Developer</option>
                                            <option value="video_editor">Video Editor</option>
                                            <option value="graphic_designer">Graphic Designer</option>
                                            <option value="marketer">Marketer</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <label>Profession</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Skills</p>
                                    <div className="form-floating">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={skills}
                                            onChange={(e) => setSkills(e.target.value)}
                                            placeholder="E.g., React, Photoshop, SEO"
                                        />
                                        <label>Skills (comma-separated)</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Portfolio Link</p>
                                    <div className="form-floating">
                                        <input
                                            type="url"
                                            className="form-control"
                                            value={portfolioLink}
                                            onChange={(e) => setPortfolioLink(e.target.value)}
                                            placeholder="https://yourportfolio.com"
                                        />
                                        <label>Portfolio Link</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Social Media Links</p>
                                    {socialMediaLinks.map((link, index) => (
                                        <div className="form-floating mb-3" key={index}>
                                            <input
                                                type="url"
                                                className="form-control"
                                                value={link.url}
                                                onChange={(e) => handleLinkChange(index, e.target.value)}
                                                placeholder={`${link.platform} Profile`}
                                            />
                                            <label>{`${link.platform} Profile`}</label>
                                        </div>
                                    ))}
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Country</p>
                                    <div className="form-floating">
                                        <select
                                            className="form-select"
                                            value={country}
                                            onChange={(e) => setCountry(e.target.value)}
                                        >
                                            <option value="" disabled>Select Country</option>
                                            {countries.map((country, index) => (
                                                <option key={index} value={country}>
                                                    {country}
                                                </option>
                                            ))}
                                        </select>
                                        <label>Country</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>State</p>
                                    <div className="form-floating">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={state}
                                            onChange={(e) => setState(e.target.value)}
                                            placeholder="State"
                                        />
                                        <label>State</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>City</p>
                                    <div className="form-floating">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={city}
                                            onChange={(e) => setCity(e.target.value)}
                                            placeholder="City"
                                        />
                                        <label>City</label>
                                    </div>
                                </div>
                                <div className="col-12 mb-3">
                                    <p>Zip Code</p>
                                    <div className="form-floating">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={zipCode}
                                            onChange={(e) => setZipCode(e.target.value)}
                                            placeholder="Zip Code"
                                        />
                                        <label>Zip Code</label>
                                    </div>
                                </div>
                                <ProfileBanner1Bttn />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProfileBanner1;
