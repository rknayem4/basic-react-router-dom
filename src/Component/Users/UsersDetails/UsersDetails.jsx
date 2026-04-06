import React from "react";
import { useLoaderData } from "react-router";

const UsersDetails = () => {
  const data = useLoaderData();
  console.log(data);
  const { name, company, phone, address } = data;
  return (
    <div className='max-w-300 mx-auto flex justify-center content-center min-h-screen text-center">'>
      <div className=" max-w-120 max-h-150 bg-gray-200 rounded-2xl p-10 m-10">
        <h1 className="text-2xl font-bold ">Name : {name} </h1>
        <div className=" border rounded-2xl p-4 my-4">
          <h4 className="text-xl font-bold">Company Details</h4>
          <p> Company Name : {company.name}</p>
          <p> Position : {company.bs}</p>
        </div>
        <div className=" border rounded-2xl p-4 my-4">
          <h4 className="text-xl font-bold">Personal Details</h4>
          <p> Address  : {address.city}</p>
          <p> Contact Number : {phone}</p>
        </div>
      </div>
    </div>
  );
};

export default UsersDetails;
