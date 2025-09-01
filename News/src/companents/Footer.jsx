import React from 'react'

const Footer = () => {
  return (
    <div className='bg-[#EFF1F0] w-full py-8'>
      <div className='container mx-auto px-6 flex flex-col md:flex-row md:items-start gap-10'>
        
        <div className='w-full md:w-[25%]'>
          <img className='w-[200px] md:w-[280px]' src="/assets/footerlogo.svg" alt="logo" />
        </div>

        <div className='w-full md:w-[25%] text-left text-sm'>
          <p className='mb-4 font-medium'>Bütün hüquqlar qorunur © 2013-2025</p>
          <p>
            Oxu.Az 24 saat ərzində, <br />
            Azərbaycan, türk və rus dillərində, ölkədə və <br />
            dünyada baş verən ən aktual və maraqlı <br />
            hadisələr barədə operativ xəbərlər, oxucuları <br />
            və cəmiyyəti maraqlandıran suallara cavablar, <br />
            analitik məqalələr, foto və videohesabatlar hazırlayır.
          </p>
        </div>

        <div className='w-full md:w-[25%] text-left text-sm'>
          <p className='font-medium'>Karyera</p>
          <p><a href="mailto:cv@oxu.az" className='underline'>cv@oxu.az</a></p>
          <p className='mt-4 font-medium'>Ümumi sorğular üçün</p>
          <p><a href="mailto:editor@oxu.az" className='underline'>editor@oxu.az</a></p>
          <p><a href="tel:0552247686" className='underline'>055 224 76 86</a></p>
        </div>

        <div className='w-full md:w-[25%] text-left text-sm'>
          <p><a href="#" className='underline'>Saytda reklam</a></p>
          <p><a href="#" className='underline'>Bizimlə əlaqə</a></p>
          <p><a href="#" className='underline'>Məxfilik siyasəti</a></p>
        </div>
        
      </div>
    </div>
  )
}

export default Footer
