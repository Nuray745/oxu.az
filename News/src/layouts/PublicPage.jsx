import React, { useState } from 'react'
import Header from '../companents/Header'
import { Outlet } from 'react-router'
import Footer from '../companents/Footer'
import TopSlider from '../companents/TopSlider';

const PublicPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <>
      <Header />
      <TopSlider className="hidden lg:flex" setSelectedCategory={setSelectedCategory} />
      <Outlet context={{selectedCategory }} />
      <Footer />  
    </>
  );
};

export default PublicPage;