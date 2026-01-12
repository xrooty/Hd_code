import React, { useDeferredValue, useTransition } from 'react';
import { ImageListItem } from '@mui/material';
import LazyLoadImage from '../LazyLoadImage/LazyLoadImage';
import './ImageCardCompo.css';

const ImageCard = React.memo(({ img, user, onClick }) => {
    const deferredImg = useDeferredValue(img);
    const deferredUser = useDeferredValue(user);
    const [isPending, startTransition] = useTransition();

    const handleClick = () => {
        startTransition(() => {
            if (onClick) onClick();
        });
    };

    return (
        <ImageListItem
            key={deferredImg._id}
            onClick={handleClick}
            className={`card-container ${isPending ? 'loading' : ''}`} // Add loading class if pending
        >
            <div className="image-container">
                <LazyLoadImage
                    src={deferredImg.imageUrl}
                    alt="Image"
                    className="card-img"
                />
                <div className="overlay">
                    <h5 className="mb-2">
                        {deferredImg.subcategory ||
                            deferredImg.category ||
                            deferredImg.subsubcategory}
                    </h5>
                    {deferredUser && (
                        <div className="d-flex align-items-center">
                            <img
                                src={deferredUser.profileImage}
                                className="rounded-circle me-2"
                                alt="Profile Pic"
                                style={{
                                    width: '30px',
                                    height: '30px',
                                    objectFit: 'cover',
                                }}
                            />
                            <p
                                className="mb-0"
                                style={{ fontSize: '14px' }}
                            >
                                {deferredUser.name}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </ImageListItem>
    );
});

export default ImageCard;
