import React, { useState, useEffect } from 'react';

const useFetchPropertyData = (url) => {
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const url = 'https://rental-home-server.onrender.com/api/v1/realEstate';
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const propertyData = await response.json();
                setProperty(propertyData?.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    return { property, loading, error };
};

export default useFetchPropertyData;
