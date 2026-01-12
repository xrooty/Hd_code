import React, { useState } from 'react';
import axios from 'axios';
import { useGlobalState } from '../../Context/Context';
import { storeImageOnFirebase } from '../../Services/ImagesStoreFirebase.js';
import { message } from 'antd';

function UploadBanner1ImageCompo() {
    const { setImageSize, setImageType, setImageUrl, setExpireDate, setImageData } = useGlobalState('');
    const [selectedImages, setSelectedImages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const allowedFileTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif", "video/mp4", "image/webp"];
    const handleFileChange = async (event) => {
        const files = Array.from(event.target.files);
        for (let file of files) {
            if (!allowedFileTypes.includes(file.type)) {
                alert("Invalid file type. Only PNG, JPG, JPEG, GIF, and MP4 are allowed.");
                return;
            }

             await storeImageOnFirebase(files);
            const updatedFileName = file.name.replace(/\s+/g, '_').replace(/\d+/g, '').replace(/\d+/g, '()');
            const updatedFile = new File([file], updatedFileName, { type: file.type });
            console.log(updatedFile)
            setImageSize((updatedFile.size / 1024).toFixed(2), "KB");
            setImageType(updatedFile.type);
            setIsLoading(true);

            const formData = new FormData();
            formData.append("file", updatedFile);
            // https://hspiks-image-server.vercel.app
            // http://localhost:4005
            try {
                const response = await axios.post("https://hspiks-image-server.vercel.app/upload", formData, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                setSelectedImages((prevImages) => [
                    ...prevImages,
                    {
                        file: updatedFile,
                        url: URL.createObjectURL(updatedFile),
                        uploadedUrl: response.data.url
                    }
                ]);
                setImageUrl(response.data.url);
                setExpireDate(response.data.expiredate);
                setImageData(response.data);
                console.log("Upload successful:", response.data);
            } catch (error) {
                console.error("Upload failed: due to large file size", error.message);
                message.error("Image upload failed. Please try again.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="py-5">
            <input
                type="file"
                className="d-none"
                id="images"
                multiple
                onChange={handleFileChange}
            />
            <label
                htmlFor="images"
                className="border rounded-3"
                style={{ width: "100%", height: "70vh" }}
            >
                <div
                    className="d-flex flex-column justify-content-center align-items-center"
                    style={{ width: "100%", height: "100%" }}
                >
                    {isLoading ? (
                        <div className="loading-spinner">
                            <i className="fa fa-spinner fa-spin" style={{ fontSize: "50px" }}></i>
                            <p>Uploading...</p>
                        </div>
                    ) : selectedImages.length > 0 ? (
                        <>
                            <div className="main-image-preview" style={{ position: 'relative' }}>
                                <img
                                    src={selectedImages[0].url}
                                    alt="Selected"
                                    style={{ maxHeight: '300px', maxWidth: '100%' }}
                                />
                            </div>
                            <div className="image-preview-grid mt-3">
                                {selectedImages.slice(1).map((image, index) => (
                                    <div key={index} style={{ position: 'relative', display: 'inline-block', margin: '5px' }}>
                                        <img
                                            src={image.url}
                                            alt={`Selected ${index + 1}`}
                                            style={{ maxHeight: '100px', maxWidth: '100px' }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-center">
                                <i
                                    className="fa-solid fa-cloud-arrow-up"
                                    style={{ fontSize: "90px" }}
                                ></i>
                                <h2 className="mt-3">Drag & Drop to Upload</h2>
                                <p className="text-muted">or click to select files from your device</p>
                                <p className="small text-muted">Supported formats: JPG, PNG, JPEG, GIF, MP4</p>
                            </div>
                        </>
                    )}
                </div>
            </label>
        </div>
    );
}

export default UploadBanner1ImageCompo;
