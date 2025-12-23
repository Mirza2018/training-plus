import { DatePicker } from "antd";
import React, { useState } from "react";
import {
  Area,
  AreaChart, 
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useUserAllRatioQuery } from "../../../redux/api/adminApi";
import Loading from "../../UI/Loading";

const CustomersOverview_AreaChat = () => {
      const currentYear = new Date().getFullYear();
      console.log(currentYear);
    const [filter, setFilter] = useState({year:currentYear});
  const { data, isLoading } = useUserAllRatioQuery(filter);
  const onChange = (date, dateString) => {
    console.log(dateString);
    setFilter({ year: dateString });
  };


  // Formatter function to add 'K' suffix to Y-axis values
  const activeDotStyle = {
    r: 7, // Size of the hover dot
    stroke: "#624021", // Color of the hover dot
    strokeWidth: 2, // Border width of the hover dot
    fill: "#D6B83F", // Inside color of the hover dot
  };
  // Custom tick style
  const tickStyle = { fill: "#000" };
  return (
    <div className=" bg-secondary-color  rounded-lg">
      <div className="flex justify-between items-center mx-5 my-5">
        <h1 className="text-xl font-bold">User Overview</h1>

        <div>
          <DatePicker onChange={onChange} picker="year" prefix="" />
        </div>
      </div>
      <div className="w-full  h-80">
        {isLoading ? (
          <Loading />
        ) : (
          <ResponsiveContainer>
            <AreaChart
              data={data?.data?.attributes}
              margin={{
                top: 20,
                right: 30,
                left: 0,
                bottom: 10,
              }}
            >
              <XAxis dataKey="month" tick={{ ...tickStyle }} tickMargin={6} />
              <YAxis tick={{ ...tickStyle }} tickMargin={16} />

              <CartesianGrid
                vertical={false}
                stroke="#E5E5EF"
                strokeDasharray="0"
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff", // Tooltip background color
                  border: "1px solid #ccc", // Tooltip border
                  borderRadius: "5px", // Tooltip border radius
                }}
                itemStyle={{ color: "#D6B83F" }} // Tooltip text color
                labelStyle={{ color: "#D6B83F" }} // Tooltip label color
              />
              <Area
                type="monotone"
                dataKey="user"
                stroke="#D6B83F"
                strokeWidth={3}
                fill="#f7f2db"
                activeDot={{ ...activeDotStyle }} // Custom hover line
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default CustomersOverview_AreaChat;
