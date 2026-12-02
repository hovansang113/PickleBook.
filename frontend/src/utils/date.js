const venueDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Ho_Chi_Minh',
    dateStyle: 'short',
});

export const getVenueDateKey = (date = new Date()) => venueDate.format(date);
export const parseDateKey = (key) => new Date(`${key}T00:00:00Z`);
