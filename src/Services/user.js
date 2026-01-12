import axios from "axios";

export const getAllUSersData = async () => {
    const response = await axios.get('https://hdpicks-main-server.vercel.app/allUsersData');
    return response.data.data;
};
