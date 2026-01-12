// services/api.js
import axios from "axios";

export const getAllDataFromDb = async () => {
    try {
        const response = await axios.get('https://hdpicks-main-server.vercel.app/AllImagesfromDB');
        return response.data.data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};
