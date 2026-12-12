export type Order = {
    _id: string;
    pickLocation: string;
    leaveLocation: string;
    pickDate: string;
    leaveDate: string;
    pickTime: string;
    leaveTime: string;
    userId: string;
    carId?: string;
    description?: string;
};

export type CreateOrderBody = Omit<Order, '_id' | 'userId' | 'carId'>;

export type UpdateOrderBody = Pick<Order, '_id'> & Partial<Omit<Order, '_id' | 'userId'>>;
