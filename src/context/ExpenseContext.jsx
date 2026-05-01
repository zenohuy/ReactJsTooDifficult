import { createContext, useMemo, useState } from "react";

export const ExpenseContext = createContext(null);

const initialTrips = [
    {
        id: "trip-1",
        destination: "Da Lat",
        travelDate: "2026-05-18",
        budget: 4500000,
        status: "Đã đặt",
    },
    {
        id: "trip-2",
        destination: "Phu Quoc",
        travelDate: "2026-06-04",
        budget: 7800000,
        status: "Chưa đặt",
    },
    {
        id: "trip-3",
        destination: "Hoi An",
        travelDate: "2026-06-22",
        budget: 3200000,
        status: "Đã đặt",
    },
];

const createExpenseId = () =>
    `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

export function ExpenseProvider({ children }) {
    const [trips, setTrips] = useState(initialTrips);

    // README 4.1: state chuyến đi được quản lý tập trung ở Context.
    const addTrip = (trip) => {
        var nextId = trips.length()+1;
        setTrips ([...trips, {...trip, id: 'trip-${nextId}'}])
    };

    // README 4.1: chuyển trạng thái đã đặt / chưa đặt cho từng chuyến đi.
    const toggleTripStatus = (tripId) => {
        setTrips(trips.map(trip => {
            if (trip.id == tripId){
                return {
                    ...trip, status: trip.status == "Đã đặt" ? "Chưa đặt": "Đã đặt"
                };
            }
            return trip;
        }));
    };

    const value = useMemo(
        () => ({
            trips,
            addTrip,
            toggleTripStatus,
        }),
        [trips],
    );

    return (
        <ExpenseContext.Provider value={value}>
            {children}
        </ExpenseContext.Provider>
    );
}
