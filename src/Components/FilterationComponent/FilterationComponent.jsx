import React from 'react'
import FilterationComponentBttn from '../FilterationComponentBttn/FilterationComponentBttn'

function FilterationComponent({changeCategory}) {
    const handleChangeCategoryname=(name)=>{
        changeCategory(name)
    }
    return (
        <>
            <section className=''>
                <div className="container py-4 bg-white">
                    <div className="row">
                        <div className="col-12">
                            <div className="row d-flex justify-content-center align-items-center">
                                <div className="col-md-2 py-0">
                                    <p className='text-white mt-2 py-2 text-center' style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163,85, 217, 1) 100%)" }}>Categories</p>
                                </div>
                                <div className="col-md-10">
                                    <div
                                        className="d-flex py-2 overflow-auto flex-nowrap"
                                        style={{ overflowY: "hidden", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
                                    >
                                        <FilterationComponentBttn />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="container">
                <div className="row">
                    <div className="col-12 d-flex justify-content-center align-items-center">
                        <div className="d-flex mt-3" style={{overflow:"auto",scrollbarWidth:"none"}}>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('image')}}>
                                    Images
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('video')}}>
                                    Videos
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('vector')}}>
                                    Vector
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('psd')}}>
                                    PSD
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('nfts')}}>
                                    NFTS
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('mockups')}}>
                                    Mockups
                                </button>
                            </div>
                            <div className="">
                                <button className="btn btn-purple me-2" style={{ background: "linear-gradient(90deg, rgba(85, 36, 163, 1) 0%, rgba(163, 85, 217, 1) 100%", color: "white" }} onClick={()=>{handleChangeCategoryname('templates')}}>
                                    Templates
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FilterationComponent
