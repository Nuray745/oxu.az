import { Link, useNavigate } from 'react-router'
import { IoSearch } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import Sidebar from './Sidebar';
import Menu from './Menu';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNews } from '../service';
import { add } from '../store/search.slice';


const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [value, setValue] = useState('');
  const dispatch = useDispatch();
  const searchResults = useSelector((store) => store.search.result);
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      const allNews = await getNews();
      console.log('allNews:', allNews);
      const newsArray = Array.isArray(allNews) ? allNews : allNews.news || allNews.data || [];
      const filter = newsArray.filter(item => item.title.toLowerCase().includes(value.toLowerCase()));
      dispatch(add(filter));
    }
    getData();
  }, [value]);



  const handleClick = (id) => {
    setValue('');
    navigate(`/details/${id}`);
  };

  return (
    
    <div className="relative">
      {menuOpen && <Menu onClose={() => setMenuOpen(false)} />}

      <div className='container mx-auto px-6 py-4 flex justify-between items-center'>
        <Link to={"/"}>
            <img src="/assets/logo.svg" alt="Logo" />
        </Link>
        <div className='flex gap-5'>
          <Link to="/auth">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              Log in
            </button>
          </Link>
       
          <div className='flex gap-6 items-center'>
            <div className='flex items-center gap-2 relative'>
              <IoSearch className='text-2xl cursor-pointer' />
              <input
                className="border border-gray-400 py-1 px-2 rounded hidden md:block"
                placeholder="Search news..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />


              {value && searchResults.length > 0 && (
                <div className='absolute top-full left-0 w-[400px] bg-white max-h-[300px] overflow-y-auto shadow-xl mt-2 rounded-lg z-50'>
                  {searchResults.map(item => (
                    <div
                      key={item.id}
                      onClick={() => handleClick(item.id)}
                      className='p-4 border-b hover:bg-gray-100 cursor-pointer'
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <GiHamburgerMenu className='text-2xl cursor-pointer' onClick={() => setMenuOpen(true)} />
          </div>
        </div>
        <Sidebar />
      </div>
    </div>
  );
};

export default Header