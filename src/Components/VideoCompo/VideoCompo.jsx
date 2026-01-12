import React, { useEffect, useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios';
import { Skeleton } from 'antd';
import { ImageList, ImageListItem } from '@mui/material';
import MoreRelatedVideosBaner1 from '../MoreRelatedVideosBaner1/MoreRelatedVideosBaner1';
import PropTypes from 'prop-types';  // Import PropTypes

function VideoCompo({ categoryname }) {
    const [show, setShow] = useState(false);
    const [allData, setAllData] = useState([]);
    const [usersData, setUsersData] = useState([]);
    const [selectedImageId, setSelectedImageId] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [loading, setLoading] = useState(true);

    const closeButton = () => {
        setShow(false);
        setSelectedImageId(null);
        setSelectedUserId(null);
    };

    useEffect(() => {
        const fetchImages = async () => {
            try {
                setLoading(true);
                const response = await axios('https://hdpicks-main-server.vercel.app/AllImagesfromDB');
                const filtered = response.data.data.filter((item) =>
                    item.category === categoryname
                );
                setAllData(filtered);
            } catch (error) {
                console.error('Error fetching images:', error);
            } finally {
                setLoading(false);
            }
        };

        const fetchUsers = async () => {
            try {
                const response = await axios('https://hdpicks-main-server.vercel.app/allUserSData');
                setUsersData(response.data.data);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchImages();
        fetchUsers();
    }, [categoryname]);

    const handleImageClick = (imageId, userId) => {
        setSelectedImageId(imageId);
        setSelectedUserId(userId);
        setShow(true);
    };

    const getColumns = useMemo(() => {
        if (window.innerWidth < 567) return 2;
        if (window.innerWidth < 900) return 3;
        return 4;
    }, [window.innerWidth]);

    return (
        <>
            <div className="container py-5">
                <div className="row g-3">
                    {loading ? (
                        [...Array(8)].map((_, index) => (
                            <div className="col-6 col-md-3 mb-2" key={index}>
                                <Skeleton.Image active style={{ width: "100%", height: "200px" }} />
                                <Skeleton active title={false} paragraph={{ rows: 1 }} />
                            </div>
                        ))
                    ) : allData.length > 0 ? (
                        <ImageList sx={{ width: '100%', height: 'auto' }} variant="masonry" cols={getColumns} gap={8}>
                            {allData.slice(0, 30).map((item) => {
                                const user = usersData.find(user => user._id === item.userId);
                                return (
                                    <ImageListItem key={item._id} onClick={() => handleImageClick(item._id, item.userId)}>
                                        <div className="card card-container rounded-4" onClick={() => handleImageClick(item._id, item.userId)}>
                                            <video
                                                src={item.imageUrl}
                                                muted  
                                                onMouseEnter={(e) => e.target.play()}  
                                                onMouseLeave={(e) => e.target.pause()} 
                                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                            ></video>
                                            <div className="card-img-overlay rounded-4 content-hide d-flex flex-column justify-content-end border-danger">
                                                <h5 className="mb-2 text-white fw-semibold" style={{ fontSize: "15px" }}>
                                                    {item.subcategory || item.category || item.subsubcategory}
                                                </h5>
                                                <div className="d-flex justify-content-between">
                                                    <div>
                                                        <img
                                                            src={user.profileImage}
                                                            className="rounded-circle me-2"
                                                            alt="Profile Pic"
                                                            style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "50%" }}
                                                        />
                                                        <p className="mb-0 me-2 text-white" style={{ fontSize: "14px" }}>{user.name}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </ImageListItem>
                                );
                            })}
                        </ImageList>

                    ) : (
                        <div className="d-flex justify-content-center align-items-center" style={{ height: "30vh" }}>
                            <p>No data found</p>
                        </div>
                    )}
                </div>
                {allData.length > 0 && !loading && (
                    <div className="d-flex justify-content-center mt-3">
                        <button className="button px-5 py-3">
                            View More
                        </button>
                    </div>
                )}
            </div>
            <Modal show={show} fullscreen={"fullscreen"} onHide={closeButton}>
                <MoreRelatedVideosBaner1
                    closeButton={closeButton}
                    imageId={selectedImageId}
                    userId={selectedUserId}
                />
            </Modal>
        </>
    );
}

// Add PropTypes validation for the categoryname prop
VideoCompo.propTypes = {
    categoryname: PropTypes.string.isRequired, // Ensure categoryname is a required string
};

export default VideoCompo;
