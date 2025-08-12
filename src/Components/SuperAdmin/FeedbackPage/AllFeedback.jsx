import { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import FeedbackTable from "./FeedbackTable";

const AllFeedback = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/feedbackData.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // console.log(data);
  
  return (
    <div className="mt-8">
      <FeedbackTable data={data} pageSize={12} />
    </div>
  );
};
export default AllFeedback;
