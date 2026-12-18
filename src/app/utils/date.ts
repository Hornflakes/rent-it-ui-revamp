import type { Order } from '@core/models/order';

export const toDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const startOfDay = (days = 0): Date => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date;
};

export const atTime = (date: Date, time: string): Date => {
    const [hours = 0, minutes = 0] = time.split(':').map(Number);
    const dateTime = new Date(date);
    dateTime.setHours(hours, minutes, 0, 0);
    return dateTime;
};

export const buildTimes = (): readonly string[] => {
    const opts: string[] = [];
    for (let minutes = 6 * 60; minutes <= 21 * 60 + 30; minutes += 30) {
        const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
        const mins = String(minutes % 60).padStart(2, '0');
        opts.push(`${hours}:${mins}`);
    }
    return opts;
};

export const toLocalTime = (isoDate: string, time: string): number => {
    return new Date(`${isoDate.slice(0, 10)}T${time}`).getTime();
};

export const pickAt = (order: Order): number => {
    return toLocalTime(order.pickDate, order.pickTime);
};

export const leaveAt = (order: Order): number => {
    return toLocalTime(order.leaveDate, order.leaveTime);
};
