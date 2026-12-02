export type BookingStatus = 'PENDING_PAYMENT' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface BookingRequest {
    courtId: number;
    bookingDate: string;
    startTime: string;
    endTime: string;
}

export interface Booking extends BookingRequest {
    id: number;
    courtName: string;
    totalPrice: number;
    depositAmount: number;
    remainingAmount: number;
    status: BookingStatus;
}
