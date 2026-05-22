import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import toast from "react-hot-toast";
import api from "../api/api.js";
import { currency } from "../utils/formatters.js";

const FILTERS = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "month", label: "This Month" },
];

const normaliseSalesData = (salesOverview = []) => {
  if (!Array.isArray(salesOverview) || salesOverview.length === 0) {
    return [];
  }

  return salesOverview.map((entry) => {
    const date = new Date(entry.orderDay);

    return {
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      sales: Number(entry.totalSales || 0),
      fullDate: date.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      date,
    };
  });
};

const SalesTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Revenue</p>
      <p className="mt-2 text-sm font-medium text-slate-500">{point.fullDate}</p>
      <p className="mt-1 text-lg font-bold text-slate-900">{currency(point.sales)}</p>
    </div>
  );
};

const subtitleByFilter = {
  "7d": "Last 7 days revenue trend",
  "30d": "Last 30 days revenue trend",
  month: "This month revenue trend",
};

const SalesChart = ({ initialSalesOverview = [], initialRange = "7d", initialHasData = false }) => {
  const [filter, setFilter] = useState(initialRange);
  const [salesOverview, setSalesOverview] = useState(initialSalesOverview);
  const [hasData, setHasData] = useState(initialHasData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSalesOverview(initialSalesOverview);
    setHasData(initialHasData);
    setFilter(initialRange);
  }, [initialHasData, initialRange, initialSalesOverview]);

  useEffect(() => {
    let ignore = false;

    const loadSales = async () => {
      setLoading(true);

      try {
        const { data } = await api.get(`/dashboard/sales?range=${filter}`);
        if (!ignore) {
          setSalesOverview(data.salesOverview || []);
          setHasData(Boolean(data.hasSalesData));
        }
      } catch (error) {
        if (!ignore) {
          toast.error(error.response?.data?.message || "Failed to load sales overview");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadSales();

    return () => {
      ignore = true;
    };
  }, [filter]);

  const displayData = useMemo(() => normaliseSalesData(salesOverview), [salesOverview]);

  const totalRevenue = useMemo(
    () => displayData.reduce((sum, item) => sum + Number(item.sales || 0), 0),
    [displayData]
  );

  const highestSale = useMemo(
    () => displayData.reduce((max, item) => Math.max(max, Number(item.sales || 0)), 0),
    [displayData]
  );

  const trend = useMemo(() => {
    if (displayData.length < 2) {
      return 0;
    }

    const first = Number(displayData[0].sales || 0);
    const last = Number(displayData[displayData.length - 1].sales || 0);

    if (first <= 0) {
      return last > 0 ? 100 : 0;
    }

    return ((last - first) / first) * 100;
  }, [displayData]);

  const trendLabel = `${trend >= 0 ? "\u2191" : "\u2193"} ${Math.abs(trend).toFixed(0)}%`;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Sales Overview</h2>
            <p className="mt-1 text-sm text-slate-500">{subtitleByFilter[filter] || subtitleByFilter["7d"]}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            <span>{trendLabel}</span>
            <span className="text-slate-400">vs previous period</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="form-control">
            <span className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Filter
            </span>
            <select
              className="select select-bordered min-w-44 rounded-xl bg-slate-50"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {FILTERS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-2xl bg-slate-50 px-4 py-3 sm:min-w-44">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Total Revenue</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{currency(totalRevenue)}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 flex h-72 items-center justify-center rounded-2xl bg-slate-50">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : !hasData ? (
        <div className="mt-8 flex h-72 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-sm font-medium text-slate-500">
          No data available
        </div>
      ) : (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Daily revenue</p>
              <p className="text-xs text-slate-400">Gradient bars, peak-day highlight, and animated loading</p>
            </div>
            <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              Peak day: {displayData.find((item) => item.sales === highestSale)?.day || "--"}
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={displayData} barGap={10}>
                <defs>
                  <linearGradient id="salesBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#0f766e" />
                  </linearGradient>
                  <linearGradient id="peakBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(148, 163, 184, 0.18)" strokeDasharray="4 4" />
                <XAxis
                  axisLine={false}
                  tickLine={false}
                  dataKey="day"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  tickFormatter={(value) => `\u20B9${Number(value).toLocaleString("en-IN")}`}
                />
                <Tooltip cursor={{ fill: "rgba(15, 118, 110, 0.08)" }} content={<SalesTooltip />} />
                <Bar
                  dataKey="sales"
                  radius={[12, 12, 4, 4]}
                  animationDuration={900}
                  animationEasing="ease-out"
                >
                  {displayData.map((entry) => (
                    <Cell
                      key={`${entry.day}-${entry.sales}`}
                      fill={entry.sales === highestSale ? "url(#peakBarGradient)" : "url(#salesBarGradient)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesChart;
