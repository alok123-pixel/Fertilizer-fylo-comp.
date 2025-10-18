import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Avail.css";

const Avail = ({ data, title }) => {
  const chartData = useMemo(() => {
    const grouped = data.reduce((acc, curr) => {
      const state = curr.state;
      const availability = parseFloat(curr.availability_in_mt_) || 0;

      if (!acc[state]) {
        acc[state] = { state, totalAvailability: 0 };
      }

      acc[state].totalAvailability += availability;
      return acc;
    }, {});

    return Object.values(grouped).sort(
      (a, b) => b.totalAvailability - a.totalAvailability
    );
  }, [data]);

  return (
    <div style={{ width: "100%", height: 500, padding: "20px" }} className="bar-chart">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>{title}</h2>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 30, right: 30, left: 14, bottom: 80 }}
        >
          <defs>
            <linearGradient id="colorAvail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#4ade80" stopOpacity={0.8} />
              <stop offset="90%" stopColor="#4ade80" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
          <XAxis
            dataKey="state"
            angle={-45}
            textAnchor="end"
            interval={0}
            height={100}
          />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="totalAvailability"
            stroke="#0fe0e7ff"
            fillOpacity={1}
            fill="url(#colorAvail)"
            name="Total Availability (MT)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Avail;
