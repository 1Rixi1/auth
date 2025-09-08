import axios from "axios";


export const api = axios.create({
    baseURL: 'https://app.pachca.com',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 15000
})


api.interceptors.response.use(res => res, err => {

    console.log(`[HTTP ERROR STATUS] - ${err?.response?.status}`)
    console.log(`[ERROR RESPONSE DATA] - ${err?.response?.data}`)
    console.log('Error ---', err)
    return Promise.reject(err)

})
