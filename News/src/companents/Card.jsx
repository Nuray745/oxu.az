import React, { useEffect, useState } from 'react';
import { FaThumbsUp, FaThumbsDown, FaRegCommentDots } from "react-icons/fa";
import { actions, getNews } from '../service';
import { useNavigate, useOutletContext } from 'react-router';
import { useDispatch } from 'react-redux';
import { add } from '../store/search.slice';

const Card = ({ item, setValue }) => {

  const [news, setNews] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const userId = localStorage.getItem('userId')

  const { selectedCategory } = useOutletContext();

  const handleCLick = async (newsId, type) => {
    const data = await actions(newsId, userId, type)
    const updateNews = await getNews()

    setNews(updateNews.data)
    dispatch(add(updateNews))

  }

  useEffect(() => {
    async function getData() {
      const res = await getNews();
      setNews(res?.data);
    }
    getData();
  }, []);

  const filteredNews = selectedCategory
    ? news.filter(item => item.category?.name === selectedCategory)
    : news;

  const handleChoose = (id) => {
    navigate(`/details/${id}`);
  };

  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 mt-20 sm:px-8 py-6">
      {/* <div className="flex overflow-x-auto scroll-snap-x mandatory gap-4 px-4">
        <div className="min-w-[250px] scroll-snap-start">
          <img src="/img/speedcat.jpg" className="w-full rounded" />
          <p className="text-center">Speedcat</p>
        </div>
        <div className="min-w-[250px] scroll-snap-start">
          <img src="/img/hstreet.jpg" className="w-full rounded" />
          <p className="text-center">H-Street</p>
        </div>
        <div className="min-w-[250px] scroll-snap-start">
          <img src="/img/suede.jpg" className="w-full rounded" />
          <p className="text-center">Suede XL</p>
        </div>
        <div className="min-w-[250px] scroll-snap-start">
          <img src="/img/palermo.jpg" className="w-full rounded" />
          <p className="text-center">Palermo</p>
        </div>
      </div> */}


      {filteredNews.map((item, i) => (
        <div

          key={i}
          className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden border border-gray-200 cursor-pointer"
        >
          <img onClick={() => handleChoose(item.id)}
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-[180px] sm:h-[200px] object-cover"
          />
          <div className="p-4 space-y-3">
            <div className="text-gray-500 text-sm flex justify-between items-center">
              <span>📅 {item.createdAt.slice(8, 10)}.{item.createdAt.slice(5, 7)}.{item.createdAt.slice(0, 4)}</span>
              <span>👁️ {item.views}</span>
            </div>
            <h2 className="text-base font-semibold text-gray-800 leading-snug line-clamp-2">
              {item.title}
            </h2>
            <p className="text-blue-600 text-sm font-medium">
              {item.category?.name}
            </p>
            <div className="flex justify-between text-gray-500 text-sm pt-2">
              <div className="flex items-center gap-1">
                <FaThumbsUp onClick={() => handleCLick(item.id, 'like')} /> <span>{item.like}</span>
              </div>
              <div className="flex items-center gap-1">
                <FaThumbsDown onClick={() => handleCLick(item.id, 'dislike')} /> <span>{item.dislike}</span>
              </div>
              <div className="flex items-center gap-1">
                <FaRegCommentDots /> <span>{item.comment_count}</span>
              </div>
            </div>
          </div>
          
        </div>
        
      ))}
    </div>
  );
};

export default Card;