import axios from "axios";

const token = localStorage.getItem('token')

export const login =  async (params) => {
    const result = await axios.post('https://news.wss.az/api/auth/login', params);
    console.log(result?.data);
    return result;
}

export const Category = async () => {
    const result = await axios.get('https://news.wss.az/api/category')
    return result
    
}

export const getNews = async () => {
    const result = await axios.get('https://news.wss.az/api/news')
    return result;
    
}

export const getDetails = async (id) => {
    const result = await axios.get(`https://news.wss.az/api/news/${id}`)
    console.log(result?.data);
    return result;   
}

export const Register =  async (params) => {
    const result = await axios.post('https://news.wss.az/api/auth/register',params)
    console(result?.data);
    return result;
}

export const searchNews = async (value) => {
    const result = await axios.get(`https://news.wss.az/api/news?search=${value}`)
    console.log(result?.data);
    return result.data;
}

export const actions = async (newsId, userId, type) => {
    const result = await axios.post(
        `https://news.wss.az/api/news/${newsId}/${userId}/user/${type}`,
        {},
        {
            headers: {
                'authorization': `Bearer ${token}`
            }
        }
    );
    return result.data;
}