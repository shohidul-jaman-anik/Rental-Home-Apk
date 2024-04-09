import { useEffect, useState } from 'react';

const fetchPropertyById = async (propertyId) => {
    try {
        const response = await fetch(`https://rental-home-server.onrender.com/api/v1/realEstate/${propertyId}`);
        if (!response.ok) {
            throw new Error('Failed to fetch property data');
        }
        const propertyData = await response.json();
        return propertyData;
    } catch (error) {
        throw new Error(`Error fetching property data: ${error.message}`);
    }
};

const useFetchSingleProperty = (propertyId) => {
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const fetchedProperty = await fetchPropertyById(propertyId);
                setProperty(fetchedProperty?.data);
                setLoading(false);
            } catch (error) {
                setError(error);
                setLoading(false);
            }
        };

        fetchProperty();
    }, [propertyId]);

    return { property, loading, error };
};

export default useFetchSingleProperty;
