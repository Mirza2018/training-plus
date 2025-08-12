/* eslint-disable react-refresh/only-export-components */
import { useEffect } from "react";
import { createBrowserRouter, useNavigate } from "react-router-dom";

import DashboardLayout from "../Components/Layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

//* Auth
import ForgotPassword from "../Pages/Auth/ForgetPassword";
import OtpPage from "../Pages/Auth/OtpPage";
import SignIn from "../Pages/Auth/SignIn";
import UpdatePassword from "../Pages/Auth/UpdatePassword";

//* Common

import Notifications from "../Components/Dashboard/Notifications";
import SettingsChangePassword from "../Pages/Common/settings/SettingsChangePassword";
import SettingsForgotPassword from "../Pages/Common/settings/SettingsForgotPassword";
import SettingsOtpPage from "../Pages/Common/settings/SettingsOtpPage";
import SettingsUpdatePassword from "../Pages/Common/settings/SettingsUpdatePassword";

//* Company Dashboard
import Loading from "../Components/UI/Loading";
// import AdminAllFeedBack from "../Pages/Admin/AllFeedback";

import FAQ from "../Components/Dashboard/FAQ/FAQ";
import PrivacyPolicy from "../Pages/Role/RestaurantOwner/DataManagementPages/PrivacyPolicy";
import TermsofService from "../Pages/Role/RestaurantOwner/DataManagementPages/TermsofService";
import SettingPage from "../Pages/Role/RestaurantOwner/SettingPage";
import AddAdmin from "../Pages/Role/SuperAdmin/AddAdmin";
import Company from "../Pages/Role/SuperAdmin/Company";
import Customer from "../Pages/Role/SuperAdmin/Customer";
import Dispatchers from "../Pages/Role/SuperAdmin/Dispatchers";
import Jobs from "../Pages/Role/SuperAdmin/Jobs";
import List from "../Pages/Role/SuperAdmin/List";
import Overview from "../Pages/Role/SuperAdmin/OverView";
import PendingPayouts from "../Pages/Role/SuperAdmin/PendingPayouts";
import ServiceAndCategories from "../Pages/Role/SuperAdmin/ServiceAndCategories";
import Subscription from "../Pages/Role/SuperAdmin/Subscription";
import Transactions from "../Pages/Role/SuperAdmin/Transactions";

import Challenges from "../Pages/Role/SuperAdmin/Challenges";
import Earnings from "../Pages/Role/SuperAdmin/Earnings";
import Categories from "../Pages/Role/SuperAdmin/Categories";
import RedeemRequest from "../Pages/Role/SuperAdmin/RedeemRequest";
import Feedback from "../Pages/Role/SuperAdmin/Feedback";
import Quotes from "../Pages/Role/SuperAdmin/Quotes";
import FAQs from "../Pages/Role/SuperAdmin/FAQs";

function AuthRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("home_care_user"));
    if (user && user.role) {
      navigate(`/${user.role}/overview`, { replace: true });
    } else {
      navigate("/signin", { replace: true });
    }
  }, [navigate]);

  // Optionally display a loading indicator
  return <Loading />;
}

const router = createBrowserRouter([
  {
    path: "/",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/dashboard",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  // {
  //   path: "companyOwner",
  //   element: (
  //     <ProtectedRoute role="companyOwner">
  //       <DashboardLayout />
  //     </ProtectedRoute>
  //   ),
  //   children: [
  //     {
  //       path: "overview",
  //       element: <CompanyOverview />,
  //     },
  //     {
  //       path: "jobs",
  //       element: <JobsCompany />,
  //     },
  //     {
  //       path: "drivers",
  //       element: <ListCompany />,
  //     },
  //     {
  //       path: "dispatchers",
  //       element: <DispatchersCompany />,
  //     },
  //     {
  //       path: "transactions",
  //       element: <TransactionsCompany />,
  //     },
  //     {
  //       path: "pending_payouts",
  //       element: <PendingPayoutsCompany />,
  //     },
  //     // {
  //     //   path: "add_admin",
  //     //   element: <AddAdminCompany />,
  //     // },
  //     {
  //       path: "notifications",
  //       element: <Notifications />,
  //     },
  //     {
  //       path: "setting",
  //       element: <SettingPage />,
  //     },
  //     {
  //       path: "settings/forgot-password",
  //       element: <SettingsForgotPassword />,
  //     },

  //     {
  //       path: "settings/otp-page",
  //       element: <SettingsOtpPage />,
  //     },

  //     {
  //       path: "settings/update-password",
  //       element: <SettingsUpdatePassword />,
  //     },
  //   ],
  // },
  {
    path: "admin",
    element: (
      <ProtectedRoute role="admin">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "overview",
        element: <Overview />,
      },
      {
        path: "users",
        element: <Customer />,
      },
      {
        path: "workouts",
        element: <ServiceAndCategories />,
      },

      {
        path: "challenges",
        element: <Challenges />,
      },

      {
        path: "earnings",
        element: <Earnings />,
      },
      {
        path: "categories",
        element: <Categories />,
      },

      {
        path: "redeem",
        element: <RedeemRequest />,
      },
      {
        path: "feedback",
        element: <Feedback />,
      },

      {
        path: "quote",
        element: <Quotes />,
      },

      {
        path: "documentation/privacy",
        element: <PrivacyPolicy />,
      },
      {
        path: "documentation/terms",
        element: <TermsofService />,
      },
      {
        path: "documentation/faqs",
        element: <FAQs />,
      },
      {
        path: "setting",
        element: <SettingPage />,
      },
      //
      {
        path: "jobs",
        element: <Jobs />,
      },
      {
        path: "dispatchers",
        element: <Dispatchers />,
      },
      {
        path: "drivers",
        element: <List />,
      },
      {
        path: "company",
        element: <Company />,
      },
      {
        path: "dispatchers",
        element: <Dispatchers />,
      },

      {
        path: "transactions",
        element: <Transactions />,
      },
      {
        path: "pending-payout",
        element: <PendingPayouts />,
      },
      {
        path: "subscription",
        element: <Subscription />,
      },

      {
        path: "add-admin",
        element: <AddAdmin />,
      },

      {
        path: "notifications",
        element: <Notifications />,
      },

      {
        path: "settings/forgot-password",
        element: <SettingsForgotPassword />,
      },

      {
        path: "settings/otp-page",
        element: <SettingsOtpPage />,
      },

      {
        path: "settings/update-password",
        element: <SettingsUpdatePassword />,
      },
      {
        path: "privacy",
        element: <PrivacyPolicy />,
      },
      {
        path: "terms",
        element: <TermsofService />,
      },
      {
        path: "faq",
        element: <FAQ />,
      },
    ],
  },
  {
    path: "signin",
    element: <SignIn />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "verify-otp",
    element: <OtpPage />,
  },
  {
    path: "update-password",
    element: <UpdatePassword />,
  },

  {
    path: "setting",
    element: <SettingPage />,
  },
  {
    path: "settings/change-password",
    element: <SettingsChangePassword />,
  },
]);

export default router;
