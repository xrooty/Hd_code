import React, { useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';

function LikeBttnSm({ imgId }) {
    const [liked, setLiked] = useState(false);
    const id = Cookies.get('id');

    const handleClick = async () => {
        try {
            setLiked(!liked);

            if (!liked) {
                const response = await axios.post('https://hdpicks-main-server.vercel.app/saveLikes', {
                    imageId: imgId, 
                    userId: id
                });
                console.log("Liked RESPONSE", response);
            } else {
                const response = await axios.post('https://hdpicks-main-server.vercel.app/unLikController', {
                    userId: id
                });
                console.log("Unliked RESPONSE", response);
            }
        } catch (error) {
            console.error("Error in like/unlike action:", error.message);
        }
    };

    return (
        <button
            onClick={handleClick}
            style={{ fontSize: "11px" }}
            className={`btn border px-4 fw-semibold py-3 ${liked ? 'text-danger' : 'text-secondary'}`}
        >
            <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            {liked ? " Liked" : " Like"}
        </button>
    );
}

export default LikeBttnSm;
