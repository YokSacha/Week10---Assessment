const API_URL = 'https://69fda8a130ad0a6fd1c1355f.mockapi.io/members';

export const getEmployees = async () => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) throw new Error('Network not working.');

        const data = await response.json();

        return data;

    }

    catch (data) {

        console.error("Fetch GET Error", error);

        return [];
    }

};