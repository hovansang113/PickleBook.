import { parseDateKey } from '../../../utils/date.js';

const dateLabel = new Intl.DateTimeFormat('vi-VN', { timeZone: 'UTC', dateStyle: 'full' });
const monthLabel = new Intl.DateTimeFormat('vi-VN', { timeZone: 'UTC', month: 'long', year: 'numeric' });

const toKey = (date) => date.toISOString().slice(0, 10);
const firstOfMonth = (key) => parseDateKey(`${key.slice(0, 7)}-01`);

export const formatCalendarDate = (key) => dateLabel.format(parseDateKey(key));
export const formatCalendarMonth = (key) => monthLabel.format(firstOfMonth(key));

export function isCalendarDate(key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key ?? '')) return false;
    const date = parseDateKey(key);
    return !Number.isNaN(date.getTime()) && toKey(date) === key;
}

export function shiftCalendarMonth(key, direction) {
    const month = firstOfMonth(key);
    month.setUTCMonth(month.getUTCMonth() + direction);
    return toKey(month);
}

export function calendarDays(key) {
    const first = firstOfMonth(key);
    const leading = (first.getUTCDay() + 6) % 7;
    const end = new Date(first);
    end.setUTCMonth(first.getUTCMonth() + 1, 0);
    const count = end.getUTCDate();
    return Array.from({ length: Math.ceil((leading + count) / 7) * 7 }, (_, index) => {
        const day = index - leading + 1;
        return day < 1 || day > count ? null : `${key.slice(0, 7)}-${String(day).padStart(2, '0')}`;
    });
}
