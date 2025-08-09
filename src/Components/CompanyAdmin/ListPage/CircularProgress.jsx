// components/CircularProgress.js
import { PieChart, Pie, Cell } from "recharts";

const CircularProgress = ({ percentage, label, color }) => {
  const data = [
    { name: "Progress", value: percentage },
    { name: "Remaining", value: 100 - percentage },
  ];

  return (
    <div style={{ textAlign: "center", margin: "0 20px" }}>
      <PieChart width={100} height={100}>
        <Pie
          data={data}
          cx={45}
          cy={45}
          innerRadius={30}
          outerRadius={40}
          startAngle={90}
          endAngle={-270}
          dataKey="value"
          fill="#8884d8"
          paddingAngle={0}
        >
          <Cell fill={color} />
          <Cell fill="#fff" />
        </Pie>
        <text
          x={50}
          y={50}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={14}
        >
          {percentage}%
        </text>
      </PieChart>
      <p style={{ color: "#fff", fontSize: "14px", marginTop: "5px" }}>
        {label}
      </p>
    </div>
  );
};

export default CircularProgress;
