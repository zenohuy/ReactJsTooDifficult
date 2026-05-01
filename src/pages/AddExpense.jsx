import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpense() {
    const { addTrip } = useContext(ExpenseContext);
    const navigate = useNavigate();
    const nameInputRef = useRef(null);
    const [formData, setFormData] = useState({
        destination: "",
        travelDate: "",
        budget: "",
        status: "Chưa đặt",
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        nameInputRef.current?.focus();
    }, []);

    // README 4.3: validate điểm đến, ngày đi và ngân sách trước khi lưu.
    const validate = () => {};

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!validate()) {
            return;
        }

        // README 4.3: submit hợp lệ thì thêm chuyến đi rồi quay về timeline.
        addTrip({});

        navigate("/");
    };

    const inputClassName =
        "mt-2 w-full rounded-2xl border bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-amber-400";
    const errorInputClassName = "border-rose-500/80 focus:border-rose-400";
    const normalInputClassName = "border-white/10";

    return (
        <main className="min-h-screen px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
                <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300/80">
                            Travel Planner
                        </p>
                        <h1 className="mt-3 text-3xl font-bold text-white">
                            Thêm chuyến đi
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-slate-300">
                            Nhập điểm đến, ngày đi, ngân sách và trạng thái đặt
                            chỗ.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="destination"
                                className="text-sm font-medium text-slate-200"
                            >
                                Điểm đến
                            </label>
                            <input
                                ref={nameInputRef}
                                id="destination"
                                name="destination"
                                type="text"
                                value={formData.destination}
                                onChange={handleChange}
                                className={`${inputClassName} ${errors.destination ? errorInputClassName : normalInputClassName}`}
                                placeholder="Nhập điểm đến"
                            />
                            {errors.destination && (
                                <p className="mt-2 text-sm text-rose-400">
                                    {errors.destination}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="travelDate"
                                className="text-sm font-medium text-slate-200"
                            >
                                Ngày đi
                            </label>
                            <input
                                id="travelDate"
                                name="travelDate"
                                type="date"
                                value={formData.travelDate}
                                onChange={handleChange}
                                className={`${inputClassName} ${errors.travelDate ? errorInputClassName : normalInputClassName}`}
                            />
                            {errors.travelDate && (
                                <p className="mt-2 text-sm text-rose-400">
                                    {errors.travelDate}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="budget"
                                className="text-sm font-medium text-slate-200"
                            >
                                Ngân sách
                            </label>
                            <input
                                id="budget"
                                name="budget"
                                type="number"
                                value={formData.budget}
                                onChange={handleChange}
                                className={`${inputClassName} ${errors.budget ? errorInputClassName : normalInputClassName}`}
                                placeholder="0"
                                min="1"
                            />
                            {errors.budget && (
                                <p className="mt-2 text-sm text-rose-400">
                                    {errors.budget}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="status"
                                className="text-sm font-medium text-slate-200"
                            >
                                Trạng thái
                            </label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={`${inputClassName} ${normalInputClassName}`}
                            >
                                <option value="Chưa đặt">Chưa đặt</option>
                                <option value="Đã đặt">Đã đặt</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => navigate("/")}
                                className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                            >
                                Hủy
                            </button>
                            <button
                                type="submit"
                                className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
                            >
                                Lưu chuyến đi
                                
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </main>
    );
}
