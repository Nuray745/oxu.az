import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { getNews } from '../service';
import { useNavigate } from 'react-router';

export default function MainSlider() {
    const [slides, setSlides] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        async function fetchSlides() {
            const res = await getNews();
            setSlides(res?.data || []);
        }

        fetchSlides();
    }, []);

    return (
        <div className="w-full h-[300px] md:h-[400px] mb-6">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={false}   // pagination deaktiv edildi
                navigation={true}
                modules={[Autoplay, Navigation]}  // Pagination modulu çıxarıldı
                className="mySwiper w-full h-full"
            >

                {slides.map((item) => (
                    <SwiperSlide
                        className='relative mb-[10px] cursor-pointer'
                        key={item.id}
                        onClick={() => navigate(`/details/${item.id}`)}
                    >
                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-full object-cover rounded-xl"
                        />
                        <div className='absolute top-80 left-40 w-[500px] h-[150px] bg-white/70'>
                            <p className='mt-5'>{item.title}</p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
