import {
  BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";

const data = [
  { name: "Heart Rate", value: 72 },
  { name: "BP", value: 120 },
  { name: "Oxygen", value: 98 },
  { name: "Temp", value: 37 }
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];

export default function HealthChart() {
  return (
    <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
      
      {/* BAR CHART */}
      <BarChart width={300} height={250} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#6366f1" />
      </BarChart>

      {/* PIE CHART */}
      <PieChart width={300} height={250}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={80}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
      </PieChart>

    </div>
  );
}