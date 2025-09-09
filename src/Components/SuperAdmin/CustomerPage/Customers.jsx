import React, { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import CustomersTable from "./CustomersTable";

const Customers = (data, meta, loading) => {
  return (
    <div className="mt-8">
      <CustomersTable data={data} meta={meta} loading={loading} pageSize={12} />
    </div>
  );
};
export default Customers;
