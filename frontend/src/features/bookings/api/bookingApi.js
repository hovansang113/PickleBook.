import { authenticatedClient as client } from '../../auth';

/** @param {import('../types').BookingRequest} bookingData @returns {Promise<import('../types').Booking>} */
const createBooking = async (bookingData) => {
    const response = await client.post('/bookings', bookingData);
    return response.data;
};

/** @returns {Promise<import('../types').Booking[]>} */
const getMyBookings = async () => {
    const response = await client.get('/bookings/me');
    return response.data;
};

/** @returns {Promise<import('../types').Booking>} */
const cancelBooking = async (bookingId) => {
    const response = await client.put(`/bookings/${bookingId}/cancel`, null);
    return response.data;
};

export default { createBooking, getMyBookings, cancelBooking };
