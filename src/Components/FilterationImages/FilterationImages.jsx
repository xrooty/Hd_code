import { ImageList, ImageListItem, Skeleton } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { getAllUSersData } from '../../Services/user';
import debounce from 'lodash/debounce'; 
import LazyLoadImage2 from '../LazyLoadImage2/LazyLoadImage2';

function FilterationImages({ name }) {
    const [imagesdata, setImagesdata] = useState([]);
    const [userData, setUserData] = useState([]);
    const [loading, setLoading] = useState(true);  
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const [imagesResponse, users] = await Promise.all([
                axios(`https://hdpicks-main-server.vercel.app/filterationByWord?searchTerm=${name}`),
                getAllUSersData()
            ]);
            setUserData(users);
            setImagesdata(imagesResponse.data.data);
        } catch (error) {
            console.error("Server error", error.message);
        } finally {
            setLoading(false);
        }
    }, [name]);

    // Debounced fetchData
    const debouncedFetchData = useMemo(() => debounce(fetchData, 500), [fetchData]);

    useEffect(() => {
        debouncedFetchData(); // Use the debounced function
        return () => {
            debouncedFetchData.cancel(); // Cleanup debounce on unmount
        };
    }, [name, debouncedFetchData]);

    // Calculate number of columns based on screen width
    const getColumns = useMemo(() => {
        const width = window.innerWidth;
        if (width < 567) return 2;
        if (width < 900) return 3;
        return 4;
    }, []);

    // Handle image click (memoized to prevent unnecessary re-renders)
    const handleImageClick = useCallback((imageId, userId) => {
        console.log(`Image clicked with ID: ${imageId} and User ID: ${userId}`);
    }, []);

    // Calculate number of skeletons based on the data length
    const skeletonCount = imagesdata.length > 0 ? imagesdata.length : 6;

    // Memoized user data rendering to avoid unnecessary recalculations
    const renderImages = useMemo(() => {
        return imagesdata.map((img) => {
            const findUser = userData.find((item) => item._id === img.userId);
            if (!findUser) return null;

            return (
                <ImageListItem key={img._id} onClick={() => handleImageClick(img._id, img.userId)}>
                    <div className="card card-container rounded-4">
                        <LazyLoadImage2
                            src={img.imageUrl}
                            alt={img.subcategory || img.category || img.subsubcategory}
                            loading="lazy" // Add native lazy loading for better performance
                        />
                        <div className="card-img-overlay rounded-4 content-hide d-flex flex-column justify-content-end border-danger">
                            <h5 className="mb-2 text-white fw-semibold" style={{ fontSize: "15px" }}>
                                {img.subcategory || img.category || img.subsubcategory}
                            </h5>
                            <div className="d-flex justify-content-between">
                                <div>
                                    <img
                                        src={findUser.profileImage}
                                        className="rounded-circle me-2"
                                        alt="Profile Pic"
                                        style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "50%" }}
                                    />
                                    <p className="mb-0 me-2 text-white" style={{ fontSize: "14px" }}>
                                        {findUser.name}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ImageListItem>
            );
        });
    }, [imagesdata, userData, handleImageClick]);

    return (
        <div className="container">
            {loading ? (
                <ImageList sx={{ width: '100%', height: 'auto' }} variant="masonry" cols={getColumns} gap={8}>
                    {[...Array(skeletonCount)].map((_, index) => (
                        <ImageListItem key={index}>
                            <Skeleton variant="rectangular" width="100%" height={"200px"} />
                        </ImageListItem>
                    ))}
                </ImageList>
            ) : imagesdata.length === 0 ? (
                <p className="text-capitalize">No data found yet</p>
            ) : (
                <ImageList sx={{ width: '100%', height: 'auto' }} variant="masonry" cols={getColumns} gap={8}>
                    {renderImages}
                </ImageList>
            )}
        </div>
    );
}

export default React.memo(FilterationImages); // Memoize component to avoid unnecessary re-renders
