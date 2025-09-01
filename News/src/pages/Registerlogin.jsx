import { Link } from 'react-router';
import { Register } from '../service';
import { useState } from 'react';

const Registerlogin = () => {
    const [value, setValue] = useState({
        username: '',
        password: '',
        gender: '',
        fullName: ''
    });
    console.log(value);

    const handleClick = async () => {
        const data = await Register(value);
        console.log(data);
        
    };
    
    return (
        <section className="bg-gray-50">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        {Object.keys(value).map((item, i) => (
                            <div key={i}>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Your {item}</label>
                                <input onChange={(e) => setValue({ ...value, [item]: e.target.value })} type='text' name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 " placeholder="name@company.com" required="" />
                            </div>
                        ))}
                        <Link to='/login' className='text-sm text-blue-500 cursor-pointer'>Login</Link>
                        <button onClick={handleClick} type="submit" className="w-full text-white cursor-pointer bg-primary-600 hover:bg-primary-700 focus:ring-4 bg-blue-600 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Sign up</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Registerlogin;