import client from '../../../lib/apiClient';

/** @returns {Promise<import('../types').Court[]>} */
const getAllCourts = async () => {
    const response = await client.get('/courts');
    return response.data;
};

/** @returns {Promise<import('../types').Court>} */
const getCourtById = async (courtId) => {
    const response = await client.get(`/courts/${courtId}`);
    return response.data;
};

/** @returns {Promise<import('../types').TimeSlot[]>} */
const getTimeSlots = async (courtId, date) => {
    const response = await client.get(`/courts/${courtId}/timeslots`, { params: { date } });
    return response.data;
};

export default { getAllCourts, getCourtById, getTimeSlots };
