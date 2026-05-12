export const getEmployees = async () => {

    try {
        const response = await fetch('http://localhost:3000/staff');

        if (!response.ok) throw new Error('Network response was not ok');

        return await response.json();
    }

    catch (error) {
        console.error("Fetch GET Error:", error);
        return [];
    }
};