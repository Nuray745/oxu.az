import React, { useEffect, useState } from "react";
import { Category } from "../service";



const TopSlider = ({ setSelectedCategory }) => {
  const [categories, setCategories] = useState([]);


  useEffect(() => {
    async function getData() {
      const res = await Category();
      setCategories(res.data ? res.data : res);
    }
    getData();
  }, []);

  return (
    <div className="hidden lg:flex w-[40%] absolute left-95  top-3 overflow-x-auto whitespace-nowrap scrollbar-hide py-2 items-center space-x-2">
      {categories.map((item, idx) => (
        <button key={idx} onClick={() => setSelectedCategory(item.name)} className="px-4 py-1 text-sm rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition whitespace-nowrap">{item.name}</button>
      ))}
    </div>
  );
};

export default TopSlider;