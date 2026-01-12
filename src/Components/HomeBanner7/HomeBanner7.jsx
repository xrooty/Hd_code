import React, { Suspense, useTransition } from 'react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { useNavigate } from 'react-router-dom';

function HomeBanner7() {
    const navigate = useNavigate();
    const [isPending, startTransition] = useTransition(); // For concurrent rendering (optional, for loading state)

    const handle = (category) => {
        startTransition(() => {
            navigate(`/collection/${category}`, { state: { category } });
        });
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-md-12 col-sm-12">
                    <Suspense fallback={<div>Loading...</div>}>
                        <Swiper
                            modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                            spaceBetween={10}
                            autoplay={{ delay: 2000, disableOnInteraction: false }}
                            loop={true}
                            breakpoints={{
                                300: { slidesPerView: 1 },
                                481: { slidesPerView: 2 },
                                781: { slidesPerView: 3 },
                                1026: { slidesPerView: 4 },
                                1201: { slidesPerView: 3 },
                            }}
                        >
                            {[
                                { title: 'Business & Work', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730801102/file_ikmbbl.png' },
                                { title: 'City & Architecture', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730801102/file_s0mbqj.png' },
                                { title: 'Education & Learning', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802125/file_qlqcf6.png' },
                                { title: 'Technology & Innovation', video: 'https://res.cloudinary.com/ds819uy6o/video/upload/v1730804364/file_yjdig6.mp4' },
                                { title: 'Nature & Landscapes', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802124/file_myj2xo.png' },
                                { title: 'Sports & Action', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802125/file_riplnh.png' },
                                { title: 'Travel & Adventure', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802124/file_rycpk1.jpg' },
                                { title: 'Coffe Cup', video: 'https://res.cloudinary.com/ds819uy6o/video/upload/v1730801102/file_kcfypc.mp4' },
                                { title: 'Wedding Invitation', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802124/file_jwrbe7.png' },
                                { title: 'Instagram Mockup', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730802124/file_kwx9n1.png' },
                                { title: 'Celebrities', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730801102/file_t2nf7a.png' },
                                { title: 'Characters', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730801101/file_xobjku.png' },
                                { title: 'Wallpaper', image: 'https://res.cloudinary.com/ds819uy6o/image/upload/v1730804363/file_zmt9a3.png' },
                            ].map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div
                                        className="card position-relative"
                                        onClick={() => handle(item.title)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        {item.video ? (
                                            <video style={{ height: "200px", objectFit: "cover" }} autoPlay muted loop>
                                                <source src={item.video} />
                                            </video>
                                        ) : (
                                            <img src={item.image} className="card-img" style={{ height: "200px" }} alt={item.title} />
                                        )}
                                        <div
                                            className="card-img-overlay d-flex align-items-center justify-content-center"
                                            style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                                        >
                                            <h5 className="card-title text-white" style={{ fontWeight: "bold" }}>
                                                {item.title}
                                            </h5>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </Suspense>
                    {isPending && <div>Loading page content...</div>}  {/* Show loading state while content is loading */}
                </div>
            </div>
        </div>
    );
}

export default HomeBanner7;
