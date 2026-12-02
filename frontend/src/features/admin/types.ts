import type { BookingStatus } from '../bookings';

export interface CalendarDay {
    date: string;
    bookingCount: number;
    reservedCount: number;
}

export interface CalendarBooking {
    id: number;
    courtId: number;
    courtName: string;
    customerName: string;
    customerPhone: string | null;
    startTime: string;
    endTime: string;
    status: BookingStatus;
    reserved: boolean;
}
