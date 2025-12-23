import Topbar from "../Shared/Topbar";

// import logo from "/images/logo.png";

import { Layout, Menu, Typography } from "antd";
import Sider from "antd/es/layout/Sider";
import { Content, Header } from "antd/es/layout/layout";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from "react-router-dom";
import TopLoadingBar from "react-top-loading-bar";
import {
  AllImages,
  DashboardLogos
} from "../../../public/images/AllImages";
import { clearAuth } from "../../redux/slices/authSlice";

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Parse the stored JSON string

  const location = useLocation();
  const pathSegment = location.pathname.split("/").pop();

  const currentPath = location.pathname;

  // Logic to set active keys
  const activeKeys = (() => {
    if (
      currentPath.includes("/profile") ||
      currentPath.includes("/edit-profile")
    ) {
      return ["profile"];
    }
    if (
      currentPath.includes("/settings/change-password") ||
      currentPath.includes("/settings/forgot-password") ||
      currentPath.includes("/settings/update-password") ||
      currentPath.includes("/settings/otp-page")
    ) {
      return ["change-password"];
    }
    if (currentPath.includes("/privacy-policy")) {
      return ["privacy-policy"];
    }
    if (currentPath.includes("/add-feedback")) {
      return ["add-feedback"];
    }
    if (currentPath.includes("/show-feedback")) {
      return ["show-feedback"];
    }
    if (currentPath.includes("/terms-and-condition")) {
      return ["terms-and-condition"];
    }
    return [currentPath.split("/")[1]]; // Default fallback
  })();

  const [collapsed, setCollapsed] = useState(false);

  // Use effect to handle screen resizing
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const adminMenuItems = [
    {
      key: "overview",
      icon: (
        <img
          src={DashboardLogos.one}
          alt="overview"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("overview")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="overview">Overview</NavLink>,
    },
    {
      key: "users",
      icon: (
        <img
          src={DashboardLogos.two}
          alt="users"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("users")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="users">users</NavLink>,
    },
    {
      key: "workouts",
      icon: (
        <img
          src={DashboardLogos.three}
          alt="workouts"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("workouts")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="workouts">Sports</NavLink>,
    },
    {
      key: "challenges",
      icon: (
        <img
          src={DashboardLogos.four}
          alt="challenges"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("challenges")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="challenges">Challenges</NavLink>,
    },
    {
      key: "earnings",
      icon: (
        <img
          src={DashboardLogos.five}
          alt="earnings"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("earnings")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="earnings">Earnings</NavLink>,
    },
    {
      key: "categories",
      icon: (
        <img
          src={DashboardLogos.six}
          alt="categories"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("categories")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="categories">Categories</NavLink>,
    },
    // {
    //   key: "redeem",
    //   icon: (
    //     <img
    //       src={DashboardLogos.seven}
    //       alt="redeem"
    //       width={16}
    //       height={16}
    //       style={{
    //         filter: location.pathname.includes("redeem")
    //           ? "brightness(0) invert(1)"
    //           : undefined,
    //       }}
    //     />
    //   ),
    //   label: <NavLink to="redeem">Redeem Request</NavLink>,
    // },
    {
      key: "quote",
      icon: (
        <img
          src={DashboardLogos.seven}
          alt="quote"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("quote")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="quote">Quote</NavLink>,
    },
    {
      key: "feedback",
      icon: (
        <img
          src={DashboardLogos.seven}
          alt="feedback"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("feedback")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="feedback">Feedback</NavLink>,
    },

    {
      key: "documentation",
      label: <span className="">Documentation</span>,
      icon: (
        <img
          src={DashboardLogos.seven}
          alt="documentation"
          width={16}
          height={16}
        />
      ),
      children: [
        {
          key: "faqs",
          icon: (
            <img
              src={DashboardLogos.dot}
              className="w-2 h-2"
              alt="faqs"
              width={4}
              height={4}
              style={{
                filter: location.pathname.includes("faqs")
                  ? "brightness(0) invert(1)"
                  : undefined,
              }}
            />
          ),
          label: <NavLink to="documentation/faqs">FAQ</NavLink>,
        },

        {
          key: "privacy",
          icon: (
            <img
              src={DashboardLogos.dot}
              className="w-2 h-2"
              alt="privacy"
              width={4}
              height={4}
              style={{
                filter: location.pathname.includes("privacy")
                  ? "brightness(0) invert(1)"
                  : undefined,
              }}
            />
          ),
          label: <NavLink to="documentation/privacy">Privacy Policy</NavLink>,
        },
        {
          key: "terms",
          icon: (
            <img
              src={DashboardLogos.dot}
              className="w-2 h-2"
              alt="terms"
              width={4}
              height={4}
              style={{
                filter: location.pathname.includes("terms")
                  ? "brightness(0) invert(1)"
                  : undefined,
              }}
            />
          ),
          label: <NavLink to="documentation/terms">Terms of Service</NavLink>,
        },
      ],
    },
    {
      key: "setting",
      icon: (
        <img
          src={DashboardLogos.eight}
          alt="setting"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("setting")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="setting">Setting Profile</NavLink>,
    },
    {
      key: "logout",
      icon: (
        <img
          src={DashboardLogos.nine}
          alt="logout"
          width={16}
          height={16}
          style={{ color: "#222222", fontSize: "16px" }}
        />
      ),
      label: (
        <div
          onClick={() => {
            dispatch(clearAuth());
            navigate("/signin");
          }}
        >
          <NavLink to="/signin">Log Out</NavLink>
        </div>
      ),
    },
  ];

  // const companyOwner = [
  //   {
  //     key: "overview",
  //     icon: (
  //       <img
  //         src={DashboardLogos.one}
  //         alt="overview"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("overview")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="overview">Overview</NavLink>,
  //   },
  //   {
  //     key: "jobs",
  //     icon: (
  //       <img
  //         src={DashboardLogos.two}
  //         alt="jobs"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("jobs")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="jobs">Jobs</NavLink>,
  //   },
  //   {
  //     key: "drivers",
  //     icon: (
  //       <img
  //         src={DashboardLogos.four}
  //         alt="drivers"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("drivers")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="drivers">Drivers</NavLink>,
  //   },

  //   {
  //     key: "dispatchers",
  //     icon: (
  //       <img
  //         src={DashboardLogos.six}
  //         alt="dispatchers"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("dispatchers")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="dispatchers">Dispatchers</NavLink>,
  //   },
  //   {
  //     key: "transactions",
  //     icon: (
  //       <img
  //         src={DashboardLogos.eight}
  //         alt="transactions"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("transactions")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="transactions">Transactions</NavLink>,
  //   },
  //   {
  //     key: "pending_payouts",
  //     icon: (
  //       <img
  //         src={DashboardLogos.nine}
  //         alt="pending_payouts"
  //         width={16}
  //         height={16}
  //         style={{
  //           filter: location.pathname.includes("pending_payouts")
  //             ? "brightness(0) invert(1)"
  //             : undefined,
  //         }}
  //       />
  //     ),
  //     label: <NavLink to="pending_payouts">Pending Payouts</NavLink>,
  //   },
  //   {
  //     key: "settings",
  //     label: <span className="">Settings</span>,
  //     icon: (
  //       <img
  //         src={DashboardLogos.eleven}
  //         alt="settings"
  //         width={16}
  //         height={16}
  //       />
  //     ),
  //     children: [
  //       {
  //         key: "profile",
  //         icon: (
  //           <img
  //             src={DashboardLogos.twelve}
  //             alt="profile"
  //             width={16}
  //             height={16}
  //           />
  //         ),
  //         label: <NavLink to="setting">profile</NavLink>,
  //       },
  //     ],
  //   },
  // ];

  const commonItems = [];

  // Select the appropriate menu items based on user role
  const menuItems = adminMenuItems

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Start the progress bar when the route changes
    setProgress(0);

    // After a delay, finish loading the progress bar (you can adjust this delay)
    const timeout = setTimeout(() => {
      setProgress(100);
    }, 100); // Adjust delay as necessary

    // Reset progress once loading is finished
    const resetTimeout = setTimeout(() => {
      setProgress(0);
    }, 200); // Reset after 1.5 seconds to ensure it reaches 100%

    // Cleanup timeouts on component unmount
    return () => {
      clearTimeout(timeout);
      clearTimeout(resetTimeout);
    };
  }, [location]);

  return (
    <div className="h-screen ">
      <TopLoadingBar
        color="#fcd34d" // Customize the color
        progress={progress} // Dynamic progress based on state
        height={5} // Customize height of the bar
        onLoaderFinished={() => setProgress(0)} // Reset after loading
      />
      <ScrollRestoration />
      <Layout className="!relative  ">
        <Sider
          breakpoint="lg"
          collapsedWidth="0"
          width={240}
          trigger={null}
          collapsible
          collapsed={collapsed}
          style={{
            background: "#fff",
            boxShadow: "0px 0px 5px #00000040",
            position: "sticky",
            top: 0,
            height: "100vh",
            overflowY: "auto",
          }}
          className=""
        >
          <Link to="/">
            <img
              src={AllImages.logo}
              alt="logo"
              width={0}
              height={0}
              sizes="100vw"
              className="my-7 mx-auto w-48 "
            />
          </Link>

          {/* Menu items */}
          <Typography.Title
            className="mb-1"
            level={5}
            style={{
              paddingLeft: "6px",
              paddingRight: "6px",
              marginLeft: "12%",
            }}
          >
            {/* Menu */}
          </Typography.Title>
          <Menu
            mode="inline"
            defaultSelectedKeys={pathSegment}
            selectedKeys={pathSegment}
            style={{
              backgroundColor: "transparent",
              border: "none",
              paddingLeft: "6px",
              paddingRight: "6px",
            }}
            items={menuItems}
          />

          {/* Other menu items */}
          <Typography.Title
            level={5}
            className="mt-5"
            style={{
              paddingLeft: "6px",
              paddingRight: "6px",
              marginLeft: "12%",
            }}
          >
            {/* Other */}
          </Typography.Title>
          <Menu
            mode="inline"
            defaultSelectedKeys={pathSegment}
            selectedKeys={activeKeys}
            style={{
              paddingBottom: "40px",
              backgroundColor: "transparent",
              border: "none",
              paddingLeft: "6px",
              paddingRight: "6px",
            }}
            items={commonItems}
          />
        </Sider>
        <Layout className="">
          <Header
            style={{
              background: "transparent",
              position: "sticky",
              top: 0,
              zIndex: 999,
              marginLeft: 2,
            }}
          >
            <Topbar collapsed={collapsed} setCollapsed={setCollapsed} />
          </Header>
          <Content>
            <div className="px-2 xl:px-5 py-4 xl:py-5 ">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </div>
  );
};
export default DashboardLayout;
