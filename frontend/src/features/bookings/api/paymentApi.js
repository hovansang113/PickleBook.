import client from '../../../lib/apiClient';
import { authenticatedClient } from '../../auth';

const createVNPayPayment = async (bookingId) => {
    const response = await authenticatedClient.post('/payments/vnpay', null, { params: { bookingId } });
    return response.data;
};

const confirmVnpayReturn = async (queryParams) => {
    const response = await client.get('/payments/vnpay/return', { params: queryParams });
    return response.data;
};

export default { createVNPayPayment, confirmVnpayReturn };
