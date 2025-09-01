import { useEffect, useState } from 'react';
import TopSlider from './TopSlider';
import { Category } from '../service';
import { useNavigate } from 'react-router';

const Menu = ({ onClose }) => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await Category();
        setCategories(res.data); // Axios .data ilə gəlir
      } catch (error) {
        console.error('Kateqoriyalar yüklənmədi:', error);
      }
    };

    getCategories();
  }, []);

  

  const handleClick = (id) => {
    navigate(`/details/${id}`);
  };

  return (
    <div className="h-[400px] z-50 fixed top-0 left-0 w-full bg-white shadow-lg p-6 animate-slide-down overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onClose} className="text-lg text-gray-600 absolute right-5">✖</button>
      </div>

      {/* Dinamik kateqoriyalar */}
      <div className="flex flex-wrap cursor-pointer justify-center gap-3 mb-6 px-6 py-4 sm:px-0">
        {categories.map((category) => (
          <p 
            onClick={() => handleClick(category.id)}
            key={category.id}
            href="#"
            className="px-4 py-2 border border-gray-600 rounded-full text-sm font-medium text-gray-800 hover:bg-gray-100 transition"
          >
            {category.name}
          </p>
        ))}
      </div>


      <div className='flex items-center justify-around gap-10 mt-6 text-sm text-gray-600'>
        <div>
          <p className="font-semibold">Karyera</p>
          <a href="mailto:cv@oxu.az" className="underline">cv@oxu.az</a>
        </div>
        <div>
          <p className="font-semibold">Ümumi sorğular üçün</p>
          <p><a href="mailto:editor@oxu.az" className="underline">editor@oxu.az</a>, 055 224 76 86</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;