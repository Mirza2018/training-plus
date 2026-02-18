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

import PrivacyPolicy from "../Pages/Role/RestaurantOwner/DataManagementPages/PrivacyPolicy";
import TermsofService from "../Pages/Role/RestaurantOwner/DataManagementPages/TermsofService";
import SettingPage from "../Pages/Role/RestaurantOwner/SettingPage";
import Customer from "../Pages/Role/SuperAdmin/Customer";

import ServiceAndCategories from "../Pages/Role/SuperAdmin/ServiceAndCategories";
import Transactions from "../Pages/Role/SuperAdmin/Transactions";

import Categories from "../Pages/Role/SuperAdmin/Categories";
import Challenges from "../Pages/Role/SuperAdmin/Challenges";
import Earnings from "../Pages/Role/SuperAdmin/Earnings";
import FAQs from "../Pages/Role/SuperAdmin/FAQs";
import Feedback from "../Pages/Role/SuperAdmin/Feedback";
import Quotes from "../Pages/Role/SuperAdmin/Quotes";
import RedeemRequest from "../Pages/Role/SuperAdmin/RedeemRequest";
import AdminObserve from "../Pages/Role/SuperAdmin/AdminObserve";
import WebPrivacyPolicy from "../Pages/Role/RestaurantOwner/DataManagementPages/WebPrivacyPolicy";
import ContactInfo from "../Pages/Role/RestaurantOwner/DataManagementPages/ContactInfo";

function AuthRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/admin/overview`, { replace: true });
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
        element: <AdminObserve />,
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

      // {
      //   path: "redeem",
      //   element: <RedeemRequest />,
      // },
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

      {
        path: "transactions",
        element: <Transactions />,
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
      // {
      //   path: "faq",
      //   element: <FAQ />,
      // },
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
    path: "privacy-policy",
    element: <WebPrivacyPolicy />,
  },
  {
    path: "support",
    element: <ContactInfo />,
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
