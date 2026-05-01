import React from "react";

function ExpenseItem({ trip, onToggle }) {
    const statusClasses =
        trip.status === "Đã đặt"
            ? "border-emerald-400/30 bg-emerald-400/12 text-emerald-200"
            : "border-amber-400/30 bg-amber-400/12 text-amber-100";

    return (
        <article className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 shadow-lg shadow-black/20">
            <div className="flex items-start gap-4">
                <div
                    className={`mt-1 h-3 w-3 rounded-full ${trip.status === "Đã đặt" ? "bg-emerald-300" : "bg-amber-300"}`}
                />
                <div className="flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <p className="text-lg font-semibold text-white">
                                {trip.destination}
                            </p>
                            <p className="mt-1 text-sm text-slate-400">
                                Ngày đi:{" "}
                                {new Date(
                                    `${trip.travelDate}T00:00:00`,
                                ).toLocaleDateString("vi-VN")}
                            </p>
                        </div>
                        <div
                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses}`}
                        >
                            {trip.status}
                        </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                        <div>
                            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                                Ngân sách dự kiến
                            </p>
                            <p className="mt-2 text-2xl font-black text-white">
                                {new Intl.NumberFormat("vi-VN", {
                                    style: "currency",
                                    currency: "VND",
                                }).format(trip.budget)}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => onToggle(trip.id)}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${trip.status === "Đã đặt" ? "bg-white/10 text-slate-200 hover:bg-white/15" : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"}`}
                        >
                            {trip.status === "Đã đặt"
                                ? "Chuyển sang chưa đặt"
                                : "Đánh dấu đã đặt"}
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default React.memo(ExpenseItem);
