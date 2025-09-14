/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FiBell } from "react-icons/fi";
import { MdArrowBackIos } from "react-icons/md";
import { Link } from "react-router-dom";
import { useNotificationAllQuery } from "../../redux/api/adminApi";
import { getTime } from "../../redux/lib/getTime";
import { Pagination } from "antd";

const Notifications = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 11,
  });

  const onPageChange = (page, limit) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };
  const { data: notifications } = useNotificationAllQuery(filters);
  const meta = notifications?.data?.attributes?.pagination;
  return (
    <div
      className=" text-primary-text-color rounded-xl bg-white"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <div className="flex items-center  text-black gap-1 py-3 px-5 mb-3 rounded-tl-xl rounded-tr-xl">
        <MdArrowBackIos
          className="text-xl sm:text-2xl lg:text-3xl  cursor-pointer"
          onClick={() => window.history.back()}
        />

        <h1 className="text-3xl font-bold ">Notification</h1>
      </div>
      <div className="px-4 sm:px-6 md:px-8 bg-white">
        {notifications?.data?.attributes?.notification.map((notification) => (
          <div
            key={notification._id}
            className="flex items-center space-x-3 p-2 border-b border-gray-300 last:border-none"
          >
            {/* Icon */}
            <div className=" p-2 rounded-full">
              <FiBell style={{ color: "#D6B83F" }} className=" w-6 h-6" />
            </div>

            {/* Notification text */}
            <div className="flex flex-col">
              <span className="text-lg font-medium ">
                {notification.message}
              </span>
              <span className="text-sm text-gray-400">
                {" "}
                {getTime(notification?.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="pb-4">
        <Pagination
          align="end"
          current={meta?.currentPage}
          pageSize={meta?.limit}
          total={meta?.totalResults}
          onChange={onPageChange}
          showSizeChanger={true}
        />
      </div>
    </div>
  );
};
export default Notifications;
