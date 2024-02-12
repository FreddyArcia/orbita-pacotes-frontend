export interface ReservationInterface {
    reservations: Reservations;
}

export interface Reservations {
    price: number;
    active: boolean;
    hotels: Hotel[];
    details: null;
    holders: Holder[];
    user_id: string;
    archived: boolean;
    canceled: boolean;
    currency: string;
    operator: string;
    tax_infos: any[];
    reserve_id: number;
    checkin_date: string;
    payment_type: string;
    reserve_uuid: string;
    checkout_date: string;
    reserve_status: string;
    reservation_type: string;
    search_result_id: number;
    cancellation_terms: CancellationTerm[];
    reservation_object: ReservationObject;
    reserve_created_at: string;
}

export interface Hotel {
    image: string;
    rooms: Room[];
    stars: string;
    contact: string;
    hotel_id: string;
    hotel_name: string;
    description: string;
    country_code: string;
    localization: string;
}

export interface Room {
    price: number;
    guests: Guest[];
    room_id: number;
    currency: string;
    group_id: number;
    room_type: string;
    observation: string;
    room_object: RoomObject;
    pension_type: string;
    distribution_id: number;
}

export interface Guest {
    age: number;
    name: string;
    email: string;
    guest_id: number;
    zip_code: string;
    birthdate: string;
    last_name: string;
    phone_number: string;
}

export interface RoomObject {
    code: string;
    rate: Rate;
}

export interface Rate {
    net: string;
    rooms: number;
    adults: number;
    rateKey: string;
    children: number;
    discount: string;
    rateType: string;
    allotment: number;
    boardCode: string;
    boardName: string;
    packaging: boolean;
    rateClass: string;
    discountPCT: string;
    paymentType: string;
    sellingRate: string;
    cancellationPolicies: CancellationPolicy[];
}

export interface CancellationPolicy {
    from: string;
    amount: string;
}

export interface Holder {
    name: string;
    email: string;
    company: string;
    zip_code: string;
    birthdate: string;
    holder_id: number;
    last_name: string;
    phone_number: string;
}

export interface CancellationTerm {
    cancellable: boolean;
    cancellation_id: number;
    cancellation_cost: null;
    cancellation_date: string;
}

export interface ReservationObject {
    booking_ref: string;
}
