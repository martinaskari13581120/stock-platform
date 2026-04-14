import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StockChart({ data }) {
  if (!data || data.length === 0) {
    return <p>Loading chart...</p>;
  }

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            tickFormatter={(date) => (date ? date.slice(5) : "")}
          />
          
          <YAxis
            domain={[
              (dataMin) => dataMin - 5,
              (dataMax) => dataMax + 5,
            ]}
          />

          <Tooltip formatter={(value) => `$${value}`} />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#00C49F"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}