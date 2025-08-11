import Topbar from "../Shared/Topbar";

// import logo from "/images/logo.png";

import { Layout, Menu, Typography } from "antd";
import Sider from "antd/es/layout/Sider";
import { Content, Header } from "antd/es/layout/layout";
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import TopLoadingBar from "react-top-loading-bar";
import {
  AllIcons,
  AllImages,
  DashboardLogos,
} from "../../../public/images/AllImages";

const DashboardLayout = () => {
  const userRole = JSON.parse(localStorage.getItem("home_care_user")); // Parse the stored JSON string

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
          src={DashboardLogos.three}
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
          src={DashboardLogos.seven}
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
      label: <NavLink to="workouts">Workouts</NavLink>,
    },
    {
      key: "challenges",
      icon: (
        <img
          src={DashboardLogos.seven}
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
          src={DashboardLogos.seven}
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
          src={DashboardLogos.seven}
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
    {
      key: "jobs",
      icon: (
        <img
          src={DashboardLogos.two}
          alt="jobs"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("jobs")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="jobs">Jobs</NavLink>,
    },

    {
      key: "drivers",
      icon: (
        <img
          src={DashboardLogos.four}
          alt="drivers"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("drivers")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="drivers">Drivers</NavLink>,
    },

    {
      key: "company",
      icon: (
        <img
          src={DashboardLogos.five}
          alt="company"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("company")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="company">Company</NavLink>,
    },
    {
      key: "dispatchers",
      icon: (
        <img
          src={DashboardLogos.six}
          alt="dispatchers"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("dispatchers")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="dispatchers">Dispatchers</NavLink>,
    },

    {
      key: "transactions",
      icon: (
        <img
          src={DashboardLogos.eight}
          alt="transactions"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("transactions")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="transactions">Transactions</NavLink>,
    },
    {
      key: "pending-payout",
      icon: (
        <img
          src={DashboardLogos.nine}
          alt="pending-payout"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("pending-payout")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="pending-payout">Pending Payout</NavLink>,
    },
    {
      key: "subscription",
      icon: (
        <img
          src={DashboardLogos.ten}
          alt="subscription"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("subscription")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="subscription">Subscription</NavLink>,
    },
    {
      key: "settings",
      label: <span className="">Settings</span>,
      icon: (
        <img
          src={DashboardLogos.eleven}
          alt="settings"
          width={16}
          height={16}
        />
      ),
      children: [
        {
          key: "profile",
          icon: (
            <img
              src={DashboardLogos.twelve}
              alt="profile"
              width={16}
              height={16}
            />
          ),
          label: <NavLink to="setting">profile</NavLink>,
        },
        {
          key: "privacy",
          icon: (
            <img
              src={DashboardLogos.thirteen}
              alt="privacy"
              width={16}
              height={16}
            />
          ),
          label: <NavLink to="privacy">Privacy Policy</NavLink>,
        },
        {
          key: "terms",
          icon: (
            <img
              src={DashboardLogos.fourteen}
              alt="terms"
              width={16}
              height={16}
            />
          ),
          label: <NavLink to="terms">Terms of Service</NavLink>,
        },
        {
          key: "faq",
          icon: (
            <img
              src={DashboardLogos.fifteen}
              alt="faq"
              width={16}
              height={16}
            />
          ),
          label: <NavLink to="faq">FAQ</NavLink>,
        },
      ],
    },
    {
      key: "add-admin",
      icon: (
        <img
          src={DashboardLogos.sixteen}
          alt="add-admin"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("add-admin")
              ? "brightness(1) invert(0)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="add-admin">Add Admin</NavLink>,
    },

    // {
    //   key: "data-management",
    //   label: <span className="">Data Management</span>,
    //   icon: (
    //     <img src={AllIcons.data} alt="data-management" width={16} height={16} />
    //   ),
    //   children: [
    //     {
    //       key: "privacy",
    //       icon: (
    //         <img src={AllIcons.privacy} alt="privacy" width={16} height={16} />
    //       ),
    //       label: <NavLink to="privacy">Privacy Policy</NavLink>,
    //     },
    //     {
    //       key: "terms",
    //       icon: <img src={AllIcons.terms} alt="terms" width={16} height={16} />,
    //       label: <NavLink to="terms">Terms of Service</NavLink>,
    //     },
    //     {
    //       key: "faq",
    //       icon: <img src={AllIcons.faq} alt="faq" width={16} height={16} />,
    //       label: <NavLink to="faq">FAQ</NavLink>,
    //     },
    //   ],
    // },
  ];

  const companyOwner = [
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
      key: "jobs",
      icon: (
        <img
          src={DashboardLogos.two}
          alt="jobs"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("jobs")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="jobs">Jobs</NavLink>,
    },
    {
      key: "drivers",
      icon: (
        <img
          src={DashboardLogos.four}
          alt="drivers"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("drivers")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="drivers">Drivers</NavLink>,
    },

    {
      key: "dispatchers",
      icon: (
        <img
          src={DashboardLogos.six}
          alt="dispatchers"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("dispatchers")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="dispatchers">Dispatchers</NavLink>,
    },
    {
      key: "transactions",
      icon: (
        <img
          src={DashboardLogos.eight}
          alt="transactions"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("transactions")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="transactions">Transactions</NavLink>,
    },
    {
      key: "pending_payouts",
      icon: (
        <img
          src={DashboardLogos.nine}
          alt="pending_payouts"
          width={16}
          height={16}
          style={{
            filter: location.pathname.includes("pending_payouts")
              ? "brightness(0) invert(1)"
              : undefined,
          }}
        />
      ),
      label: <NavLink to="pending_payouts">Pending Payouts</NavLink>,
    },
    {
      key: "settings",
      label: <span className="">Settings</span>,
      icon: (
        <img
          src={DashboardLogos.eleven}
          alt="settings"
          width={16}
          height={16}
        />
      ),
      children: [
        {
          key: "profile",
          icon: (
            <img
              src={DashboardLogos.twelve}
              alt="profile"
              width={16}
              height={16}
            />
          ),
          label: <NavLink to="setting">profile</NavLink>,
        },
      ],
    },
  ];

  const commonItems = [
    {
      key: "logout",
      icon: (
        <img
          src={DashboardLogos.seventeen}
          alt="logout"
          width={16}
          height={16}
          style={{ color: "#222222", fontSize: "16px" }}
        />
      ),
      label: (
        <div onClick={() => localStorage.removeItem("home_care_user")}>
          <NavLink to="/signin">Log Out</NavLink>
        </div>
      ),
    },
  ];

  // Select the appropriate menu items based on user role
  const menuItems = userRole?.role === "admin" ? adminMenuItems : companyOwner;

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
        color="#202020" // Customize the color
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
