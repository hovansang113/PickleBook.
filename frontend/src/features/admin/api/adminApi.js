import { authenticatedClient as client } from '../../auth';

const getDashboardStats = async () => {
    const response = await client.get('/admin/dashboard');
    return response.data;
};

const getAllCourts = async () => {
    const response = await client.get('/admin/courts');
    return response.data;
};

const createCourt = async (courtData) => {
    const response = await client.post('/admin/courts', courtData);
    return response.data;
};

const updateCourt = async (id, courtData) => {
    const response = await client.put(`/admin/courts/${id}`, courtData);
    return response.data;
};

const deleteCourt = async (id) => {
    await client.delete(`/admin/courts/${id}`);
};

const getAllBookings = async () => {
    const response = await client.get('/admin/bookings');
    return response.data;
};

/** @returns {Promise<import('../types').CalendarDay[]>} */
const getCalendarMonth = async (month, filters, signal) => {
    const response = await client.get('/admin/calendar', {
        params: { month, ...filters },
        signal,
    });
    return response.data;
};

/** @returns {Promise<import('../types').CalendarBooking[]>} */
const getCalendarDay = async (date, filters, signal) => {
    const response = await client.get('/admin/calendar/day', {
        params: { date, ...filters },
        signal,
    });
    return response.data;
};

const cancelBooking = async (id) => {
    const response = await client.put(`/admin/bookings/${id}/cancel`, null);
    return response.data;
};

const updateBookingStatus = async (id, status) => {
    const response = await client.put(`/admin/bookings/${id}/status`, { status });
    return response.data;
};

const completeBooking = async (id, paymentMethod = 'CASH') => {
    const response = await client.put(`/admin/bookings/${id}/complete`, { paymentMethod });
    return response.data;
};

export default {
    getDashboardStats,
    getAllCourts,
    createCourt,
    updateCourt,
    deleteCourt,
    getAllBookings,
    getCalendarMonth,
    getCalendarDay,
    cancelBooking,
    updateBookingStatus,
    completeBooking,
};
