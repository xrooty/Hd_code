import React, { useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
function LikeBttn({imgId}) {
    const [liked, setLiked] = useState(false);
    const id = Cookies.get('id');

    const handleClick = async () => {
        try {
            setLiked(!liked);

            if (!liked) {
                // Like the image
                const response = await axios.post('https://hdpicks-main-server.vercel.app/saveLikes', {
                    imageId: imgId, 
                    userId: id
                });
                console.log("Liked RESPONSE", response);
            } else {
                // Unlike the image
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
       <>
       <button
            onClick={handleClick}
            style={{ fontSize: "17px" }}
            className={`btn border px-4 fw-semibold py-3 d-none d-md-block ${liked ? 'text-danger' : 'text-secondary'}`}
        >
            <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            {liked ? " Liked" : " Like"}
        </button>
        <button
            onClick={handleClick}
            style={{fontSize:"18px"}}
            className={`btn border fw-semibold d-block d-md-none ${liked ? 'text-danger' : 'text-secondary'}`}
        >
            <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
        </button>
       </>
    );
}

export default LikeBttn;
