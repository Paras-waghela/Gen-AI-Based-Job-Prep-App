import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:8000/api/auth",
    withCredentials: true  
})

export const register = async ({ username, email, password }) => {
    try {
        const response = await api.post("/register", {
            username,
            email,
            password
        });

        return response.data;
    } catch (error) {
        console.error("Registration Error:", error);
        throw error; 
    }
}

export const login = async ({ email, password }) => {
    try {
        const response = await api.post("/login", {
            email,
            password
        });

        return response.data;
    } catch (error) {        
        console.error("Login Error:", error);        
        throw error; 
    }
}

export const logout = async () => {
    try {
        const response = await api.get("/logout");

        return response.data;
    } catch (error) {        
        console.error("Logout Error:", error);        
        throw error; 
    }
}

export const getCurrentUser = async () => {
    try {
        const response = await api.get("/currentUser");
        return response.data;
    } catch (error) {        
        // console.error("getCurrentUser Error:", error);        
        throw error; 
    }
}