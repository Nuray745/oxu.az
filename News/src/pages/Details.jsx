import { useEffect, useState } from "react";
import { data, useParams } from "react-router";
import { getNews } from "../service"; 
import { useDispatch } from "react-redux";

const Details = () => {
  const { id } = useParams();
  const [newsItem, setNewsItem] = useState(null);

  const dispatch = useDispatch()
  const userId = localStorage.getItem('userId')
  useEffect(() => {
    async function fetchNews() {
      const res = await getNews();
      const item = res.data.find(item => item.id === parseInt(id));
      setNewsItem(item);
    }

    fetchNews();
  }, [id]);


  useEffect(() => {
  async function fetchNews() {
    const res = await getNews();
    const item = res.data.find(item => item.id === parseInt(id));

    if (item) {
      const raw = localStorage.getItem("newsViews") || "{}";
      const viewsData = JSON.parse(raw);

      const currentViews = viewsData[id] || item.views || 0;

      const updatedViews = currentViews + 1;
      viewsData[id] = updatedViews;

      localStorage.setItem("newsViews", JSON.stringify(viewsData));

      const updatedItem = { ...item, views: updatedViews };
      setNewsItem(updatedItem);
    }
  }

  fetchNews();
}, [id]);


if (!newsItem) {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden mt-8 flex animate-pulse">
      <div className="w-[300px] h-[200px] bg-gray-300 rounded-md" />
      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div className="h-6 bg-gray-300 rounded w-2/3"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
    </div>
  );
}

 return (
  <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden mt-8 mb-20 flex flex-col md:flex-row">
    <img
      src={newsItem.thumbnail}
      alt="thumbnail"
      className="w-full md:w-[300px] h-auto object-cover"
    />

    <div className="p-6 flex flex-col justify-between flex-1">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">{newsItem.title}</h2>
        <p className="text-gray-700">{newsItem.content}</p>
      </div>
      <div className="flex justify-between items-center text-gray-600 mt-4 cursor-pointer">
        <span>👍 {newsItem.like}</span>
        <span>👎 {newsItem.dislike}</span>
        <p>View:{newsItem.views}</p>
      </div>
    </div>
    
  </div>
);
}
export default Details;
