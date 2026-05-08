const API_URL = 'https://69fda8a130ad0a6fd1c1355f.mockapi.io/members';

export const postEmployees = async (newEmployeeData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newEmployeeData),
        });

        if (!response.ok) throw new Error('Post request failed');

        return await response.json();

    }

    catch (error) {

        console.error("Fetch POST Error", error);

        return null;
    }

};