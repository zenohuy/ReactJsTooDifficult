import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import ExpenseItem from "../components/ExpenseItem";
import { ExpenseContext } from "../context/ExpenseContext";

export default function Home() {
    const { trips, toggleTripStatus } = useContext(ExpenseContext);

    const summary = useMemo(() => {
        const totalTrips = trips.length;
        const bookedTrips = trips.filter(
            (trip) => trip.status === "Đã đặt",
        ).length;
        const pendingTrips = totalTrips - bookedTrips;
        const totalBudget = trips.reduce(
            (sum, trip) => sum + Number(trip.budget || 0),
            0,
        );

        return {
            totalTrips,
            bookedTrips,
            pendingTrips,
            totalBudget,
        };
    }, [trips]);

    // README 4.2: timeline sắp theo ngày đi để nhìn lịch trình rõ hơn. (useMemo + sort + [..trips])
    const sortedTrips = useMemo(() => 0);

    return (
        <main className="min-h-screen px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur">
                    <div className="flex flex-col gap-6 border-b border-white/10 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300/80">
                                Travel Planner
                            </p>
                            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                                Lịch trình chuyến đi
                            </h1>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                                Quản lý điểm đến, ngày khởi hành, ngân sách và
                                trạng thái đã đặt hay chưa đặt trong một bố cục
                                lịch trình.
                            </p>
                        </div>
                        <Link
                            to="/add"
                            className="inline-flex items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
                        >
                            Thêm chuyến đi
                        </Link>
                    </div>

                    <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
                        <aside className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <article className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
                                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                                        Tổng chuyến đi
                                    </p>
                                    <p className="mt-3 text-4xl font-black text-white">
                                        {summary.totalTrips}
                                    </p>
                                </article>
                                <article className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5">
                                    <p className="text-sm uppercase tracking-[0.25em] text-emerald-200/80">
                                        Đã đặt
                                    </p>
                                    <p className="mt-3 text-4xl font-black text-emerald-300">
                                        {summary.bookedTrips}
                                    </p>
                                </article>
                                <article className="rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5">
                                    <p className="text-sm uppercase tracking-[0.25em] text-amber-200/80">
                                        Chưa đặt
                                    </p>
                                    <p className="mt-3 text-4xl font-black text-amber-300">
                                        {summary.pendingTrips}
                                    </p>
                                </article>
                                <article className="rounded-3xl border border-sky-400/20 bg-sky-400/10 p-5">
                                    <p className="text-sm uppercase tracking-[0.25em] text-sky-200/80">
                                        Tổng ngân sách
                                    </p>
                                    <p className="mt-3 text-3xl font-black text-sky-300">
                                        {new Intl.NumberFormat("vi-VN", {
                                            style: "currency",
                                            currency: "VND",
                                        }).format(summary.totalBudget)}
                                    </p>
                                </article>
                            </div>

                            <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-5">
                                <div className="flex items-center justify-between text-sm text-slate-300">
                                    <span>Booking status</span>
                                    <span>
                                        {summary.bookedTrips}/
                                        {summary.totalTrips}
                                    </span>
                                </div>
                                <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400"
                                        style={{
                                            width: `${summary.totalTrips === 0 ? 0 : Math.round((summary.bookedTrips / summary.totalTrips) * 100)}%`,
                                        }}
                                    />
                                </div>
                                <p className="mt-4 text-sm leading-6 text-slate-300">
                                    const {trips } = useContext(ExpenseContext);
                                    return (
                                        <div>
                                            {trips.map((trip) =>(
                                                <ExpenseItem key = {trip.id} trip={trip} onToggle={toggleTripStatus}/>
                                            ))}
                                        </div>
                                    )
                                </p>
                            </div>
                        </aside>

                        <section className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold text-white">
                                    Timeline chuyến đi
                                </h2>
                                <span className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-sm text-slate-300">
                                    {summary.totalTrips} mục
                                </span>
                            </div>

                            <div className="relative space-y-4 pl-4 before:absolute before:bottom-0 before:left-2 before:top-3 before:w-px before:bg-white/10">
                                {sortedTrips.length > 0 ? (
                                    // README 4.2: map từng chuyến đi thành một card trong timeline.
                                    sortedTrips.map((trip) => (
                                        <div className="">NULL</div>
                                    ))
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 p-8 text-center text-slate-400">
                                        Chưa có chuyến đi nào.
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                </section>
            </div>
        </main>
    );
}
