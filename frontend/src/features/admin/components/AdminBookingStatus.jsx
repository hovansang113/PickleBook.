import Icon from '../../../components/Icon';
import { bookingStatusClass, bookingStatusLabel } from '../../bookings';

const statusIcons = {
    PENDING_PAYMENT: 'clock',
    CONFIRMED: 'check',
    COMPLETED: 'checkCircle',
    CANCELLED: 'close',
    NO_SHOW: 'userMinus',
};

export default function AdminBookingStatus({ status }) {
    return (
        <span className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${bookingStatusClass[status] ?? 'bg-neutral-100 text-neutral-700'}`}>
            <Icon name={statusIcons[status] ?? 'clipboard'} className="size-3.5" />
            {bookingStatusLabel[status] ?? status}
        </span>
    );
}
