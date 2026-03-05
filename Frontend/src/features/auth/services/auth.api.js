import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

// Register function
export async function register({ username, email, password }) {
    try {
    const response = await api.post('/api/auth/register',{
        username, email, password
    });

    return response.data;

    } catch (error) {
        console.log(error);
    }
};

// Login function
export async function login({email, password}) {
    try {
        const response = await api.post('/api/auth/login',{
        email, password
    });

    return response.data;

    } catch (error) {
        console.log(error)
    }
};

//logout function
export async function logout() {
    try {
        const response = await api.get("/api/auth/logout");

    return response.data;
     
    } catch (error) {
        console.log(error)
    }
};

//Get-me function
export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me");

    return response.data;

    } catch (error) {
        console.log(error)
    }
};