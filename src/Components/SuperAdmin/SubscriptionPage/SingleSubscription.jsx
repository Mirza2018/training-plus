import React from 'react';
import { CiCircleCheck } from 'react-icons/ci';
import { FaCheckCircle } from 'react-icons/fa';

const SingleSubscription = () => {
    return (
      <div className='flex flex-col justify-start items-start gap-2  bg-black p-4 rounded-2xl w-fit'>
        <h1 className="text-2xl font-bold">Subscription</h1>
        <p className="text-5xl font-bold">
          $79.99<span className="text-3xl font-medium">/mo</span>
        </p>
        <p className="text-xl font-medium flex justify-start items-center gap-2">
          <FaCheckCircle className=" text-white" /> Feature
          1
            </p>
            <button className='bg-white text-black text-2xl font-bold  w-full rounded-2xl py-2 cursor-pointer'>Edit</button>
      </div>
    );
};

export default SingleSubscription;