import { Link } from "react-router-dom";
import { AllIcons } from "../../../../public/images/AllImages";

const activities = [
  {
    id: "1",
    activity: "You added a company successfully.",
    description:
      "You added a company to your app successfully. Now they can add users.",
    time: "2:00 PM",
  },
  {
    id: "2",
    activity: "A company added 6 Service Users.",
    description: "A company added 6 Service Users to your app.",
    time: "2:00 PM",
  },
  {
    id: "3",
    activity: "A company added 4 Carers.",
    description: "A company added 4 Carers to your app.",
    time: "2:00 PM",
  },
  {
    id: "4",
    activity: "You added a company successfully.",
    description:
      "You added a company to your app successfully. Now they can add users.",
    time: "2:00 PM",
  },
  {
    id: "5",
    activity: "A company added 6 Service Users.",
    description: "A company added 6 Service Users to your app.",
    time: "2:00 PM",
  },
  {
    id: "6",
    activity: "A company added 4 Carers.",
    description: "A company added 4 Carers to your app.",
    time: "2:00 PM",
  },
  {
    id: "7",
    activity: "A company added 8 Service Users.",
    description: "A company added 8 Service Users to your app.",
    time: "3:00 PM",
  },
  {
    id: "8",
    activity: "You added a company successfully.",
    description:
      "You added a company to your app successfully. Now they can add users.",
    time: "3:30 PM",
  },
  {
    id: "9",
    activity: "A company added 5 Carers.",
    description: "A company added 5 Carers to your app.",
    time: "4:00 PM",
  },
  {
    id: "10",
    activity: "A company added 3 Service Users.",
    description: "A company added 3 Service Users to your app.",
    time: "4:15 PM",
  },
  {
    id: "11",
    activity: "A company added 7 Carers.",
    description: "A company added 7 Carers to your app.",
    time: "5:00 PM",
  },
  {
    id: "12",
    activity: "You added a company successfully.",
    description:
      "You added a company to your app successfully. Now they can add users.",
    time: "5:30 PM",
  },
  {
    id: "13",
    activity: "A company added 10 Service Users.",
    description: "A company added 10 Service Users to your app.",
    time: "6:00 PM",
  },
  {
    id: "14",
    activity: "A company added 2 Carers.",
    description: "A company added 2 Carers to your app.",
    time: "6:15 PM",
  },
  {
    id: "15",
    activity: "You added a company successfully.",
    description:
      "You added a company to your app successfully. Now they can add users.",
    time: "6:30 PM",
  },
];

const RecentNotification = () => {
 const user = JSON.parse(localStorage.getItem("home_care_user")); // Parse the stored JSON string

  console.log(user.role);
  
  return (
    <div
      className="w-full max-h-[300px] xl:max-h-[600px] overflow-y-auto  rounded-xl relative bg-secondary-color text-white"
      style={{ boxShadow: "0px 0px 5px 1px #00000040" }}
    >
      <div className="flex justify-between items-center sticky top-0 p-5  z-10 bg-secondary-color">
        <h1 className="text-xl font-semibold">Recent Activity</h1>
        <Link to={`/${user.role}/notifications`}>
          <p className="cursor-pointer underline text-[#8A8D8E] ">View all</p>
        </Link>
      </div>

      <div className="flex flex-col gap-5 p-5">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start  gap-2">
            <div className=" p-1  rounded-full ">
              <img src={AllIcons.bell} className="w-7 h-7" alt="" />
            </div>
            <div>
              <p className=" text-white">{activity.activity}</p>
              <p className="text-xs text-[#8A8D8E] mt-2">
                {activity.description}
              </p>
              <p className="text-xs  mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentNotification;
