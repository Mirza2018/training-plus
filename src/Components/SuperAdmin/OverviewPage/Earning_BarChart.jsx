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
import { useEarningRatioQuery } from "../../../redux/api/adminApi";
import Loading from "../../UI/Loading";
import { useState } from "react";

const Earning_BarChart = () => {
    const currentYear = new Date().getFullYear();
    console.log(currentYear);
  const [filter, setFilter] = useState({year:currentYear});
  const { data, isLoading } = useEarningRatioQuery(filter);


  

  const onChange = (date, dateString) => {
    console.log(dateString);
    setFilter({ year: dateString });
  };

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
        {isLoading ? (
          <Loading />
        ) : (
          <ResponsiveContainer>
            <BarChart
              data={data?.data?.attributes}
              margin={{
                top: 10,
                right: 20,
                left: 0,
                bottom: 0,
              }}
              barCategoryGap={30} // Adjust the gap between bars if necessary
            >
              <XAxis dataKey="month" tick={{ ...tickStyle }} tickMargin={6} />
              <YAxis tick={{ ...tickStyle }} tickMargin={16} />
              {/* Add several horizontal black lines using ReferenceLine */}
              <CartesianGrid
                vertical={false}
                stroke="#E5E5EF"
                strokeDasharray="0"
              />
              <Bar
                dataKey="earnings"
                fill="#D6B83F" // Bar color
                barSize={25} // Width of each bar
                radius={[10, 10, 10, 10]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default Earning_BarChart;
