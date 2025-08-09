import { DatePicker } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ReferenceLine,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
const data = [
  { name: "Jan", uv: 80 },
  { name: "Feb", uv: 70 },
  { name: "Mar", uv: 50 },
  { name: "Apr", uv: 60 },
  { name: "May", uv: 30 },
  { name: "Jun", uv: 20 },
  { name: "Jul", uv: 45 },
  { name: "Aug", uv: 36 },
  { name: "Sep", uv: 53 },
  { name: "Oct", uv: 69 },
  { name: "Nov", uv: 78 },
  { name: "Dec", uv: 36 },
];
const onChange = (date, dateString) => {
  console.log(date, dateString);
};
const Earning_BarChart = () => {
  // Formatter function to add 'K' suffix to Y-axis values
  const yAxisTickFormatter = (value) => `${value}`;

  // Custom tick style
  const tickStyle = { fill: "#000" };

  return (
    <div className=" bg-secondary-color rounded-lg">
      <div className="flex justify-between items-center mx-5 my-5">
        <h1 className="text-xl font-bold">Monthly Earning</h1>

        <div>
          <DatePicker onChange={onChange} picker="year" prefix="" />
        </div>
      </div>
      {/* <div className="w-full h-1 border-t border-secondary-color mb-5 "></div> */}
      <div className="w-full h-80">
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 0,
            }}
            barCategoryGap={30} // Adjust the gap between bars if necessary
          >
            <XAxis dataKey="name" tick={{ ...tickStyle }} tickMargin={6} />
            <YAxis tick={{ ...tickStyle }} tickMargin={16} />
            {/* Add several horizontal black lines using ReferenceLine */}
            <CartesianGrid
              vertical={false}
              stroke="#E5E5EF"
              strokeDasharray="0"
            />
            <Bar
              dataKey="uv"
              fill="#D6B83F" // Bar color
              barSize={25} // Width of each bar
              radius={[10, 10, 10, 10]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Earning_BarChart;
