import React, { useEffect, useState } from 'react'

function FilterationComponentBttn() {
    const [categoryNames, setCategoryesname] = useState([]);
    const arr = ["All Category", "NFT", "Backgrounds", "Banners", "Business", "Business cards", "Cartoons", "Clip art", "Drawings", "AI Images", "Wallpaper", "Education", "Emotions", "Flyers", "Food & drink", "Greeting cards", "Icons", "Illustrations", "Lifestyle", "Logos", "Mockups", "Nature"];
    useEffect(() => {
        setCategoryesname(arr)
    }, [])
    return (
        <>
            {
                categoryNames.map((names,index) => (
                    <button className="btn btn-light py-2 me-2"
                     key={index} style={{ minWidth: 150 }}>
                        {names}
                    </button>
                ))
            }
        </>
    )
}

export default FilterationComponentBttn