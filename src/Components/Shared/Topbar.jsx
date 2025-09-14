/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { BarsOutlined, BellFilled } from "@ant-design/icons";
import { Avatar, Badge, Dropdown, Skeleton } from "antd";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  useNotificationAllQuery,
  useNotificationCountQuery,
  useNotificationReadMutation,
  useUserProfileQuery,
} from "../../redux/api/adminApi";
import { getImage } from "../../redux/lib/getImage";
import { getTime } from "../../redux/lib/getTime";
import io from "socket.io-client";
import { toast } from "sonner";

import { getSocketUrl } from "../../redux/getBaseUrl";

const Topbar = ({ collapsed, setCollapsed }) => {
  const { data, currentData, isLoading, isSuccess } = useUserProfileQuery();
  const { data: notifications } = useNotificationAllQuery({ limit: 4 });
  const { data: notificationCount } = useNotificationCountQuery();
  const [notificationRead] = useNotificationReadMutation();
  const toastId = "notificationToast";
  const [imageUrl, setImageUrl] = useState(
    getImage(data?.data?.attributes?.image)
  );
  const [unreadCount, setUnreadCount] = useState(0);
  useEffect(() => {
    setUnreadCount(notificationCount?.data?.attributes?.count || 0);
  }, [notificationCount?.data?.attributes?.count]);
  const [socketStatus, setSocketStatus] = useState("disconnected"); // For debugging

  console.log("count", notificationCount?.data?.attributes?.count);

  useEffect(() => {
    setImageUrl(getImage(data?.data?.attributes?.image));
  }, [data]);

  useEffect(() => {
    const allInfo = JSON.parse(localStorage.getItem("persist:training_plus"));
    const token = JSON.parse(allInfo?.auth)?.accessToken; // Added optional chaining
    const socketUrl = getSocketUrl();

    console.log("Socket URL:", socketUrl);
    console.log("Auth Token:", token); // Log to check if token exists

    if (!token) {
      console.error("No auth token found. Socket connection may fail.");
      // toast.error("Authentication token missing. Please log in again.");
      return;
    }

    const socket = io(socketUrl, {
      transports: ["websocket"],
      auth: { token },
    });

    console.log("Initializing socket connection...");

    socket.on("connect", () => {
      console.log("Socket connected successfully");
      setSocketStatus("connected");
      // toast.success("Socket connected");
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message);
      setSocketStatus("error");
      // toast.error(`Socket connection failed: ${err.message}`);
    });

    socket.on("error", (err) => {
      console.error("Socket error:", err);
      // toast.error(`Socket error: ${err}`);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
      setSocketStatus("disconnected");
      // toast.warning(`Socket disconnected: ${reason}`);
    });

    socket.on("admin notification", (msg) => {
      console.log("Received admin_notification:", msg);
      setUnreadCount(msg?.data?.unreadCount);
      toast.success(msg?.message || "New notification received!", {
        id: toastId,
        duration: 2000,
      });
    });

    // Check initial connection status
    if (socket.connected) {
      console.log("Socket is already connected");
      setSocketStatus("connected");
    } else {
      console.log("Socket not connected yet");
    }

    return () => {
      console.log("Cleaning up socket");
      socket.disconnect();
    };
  }, []);

  const handleMenuClick = () => {
    setCollapsed(false);
  };

  // For debugging: You can display socketStatus somewhere if needed
  // console.log('Current socket status:', socketStatus);

  // return
  const notificationMenu = (
    <div
      className="flex flex-col gap-4 w-full text-center bg-white p-4 rounded-lg"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
      onClick={handleMenuClick}
    >
      {notifications?.data?.attributes?.notification.map((notification) => (
        <div className="test-start" key={notification?._id}>
          <div className="flex gap-2">
            <BellFilled style={{ color: "#D6B83F" }} />
            <div className="flex flex-col items-start">
              <p>{notification.message}</p>
              <p className="text-gray-400">
                {getTime(notification?.createdAt)}
              </p>
            </div>
          </div>
        </div>
      ))}
      <Link
        to={`/admin/notifications`}
        onClick={() => {
          notificationRead();
          setUnreadCount(0);
        }}
        className="w-2/3 mx-auto !bg-[#D6B83F] !text-white rounded h-8 py-1"
      >
        See More
      </Link>
    </div>
  );
  return (
    <div className="py-4 mx-[-40px] flex justify-between items-center bg-secondary-color rounded-full  mt-2">
      <div className="flex items-center gap-2 text-base-color ml-4">
        <BarsOutlined
          onClick={() => setCollapsed(!collapsed)}
          className="text-3xl !text-white"
        />
      </div>
      <div className="flex items-center justify-center mr-5 gap-5">
        <Dropdown
          overlay={notificationMenu}
          trigger={["hover"]}
          placement="bottomRight"
          className="cursor-pointer"
        >
          <Badge count={unreadCount} showZero>
            <BellFilled
              shape="circle"
              size="small"
              className="bg-[#F7F5F5] py-5 px-2 text-2xl rounded-full shadow h-6 font-bold text-secondary-color border border-[#8D969B]"
            />
          </Badge>
        </Dropdown>
        <Link
          to="setting"
          className="flex items-center justify-center gap-2 bg-transparent text-base-color border-0 rounded-lg h-8 px-2 py-1  mr-5"
        >
          <div className="flex gap-2 bg-white border border-[#8D969B] p-1 rounded-lg h-14">
            {data?.data?.attributes?.image ? (
              <Avatar
                src={imageUrl}
                size={"large"}
                alt="profile_pic"
                className="rounded-full object-cover aspect-square size-10"
              />
            ) : (
              <Skeleton.Avatar />
            )}

            <div>
              <p className="text-black text-sm font-bold w-28 truncate">
                {data?.data?.attributes?.fullName ? (
                  data?.data?.attributes?.fullName
                ) : (
                  <Skeleton.Input />
                )}
              </p>
              <p className="text-xs font-normal text-black">Admin</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};
export default Topbar;
