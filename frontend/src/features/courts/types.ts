export interface Court {
    id: number;
    name: string;
    description: string | null;
    address: string;
    image: string | null;
    price_per_hour: number;
    open_time: string;
    close_time: string;
    slot_duration_minutes: number;
    status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE';
    rating: number | null;
    court_type: 'INSIDE' | 'OUTSIDE';
}

export interface TimeSlot {
    startTime: string;
    endTime: string;
    available: boolean;
}
