import React from "react";
import { Link, useLoaderData } from "react-router";

const Users = () => {
  const users = useLoaderData()
  console.log(users)

  return (
    <div className="max-w-300 mx-auto grid grid-cols-3 gap-2 min-w-screen text-center">
      {
        users.map(data => 
          <div key={data.id} className="border border-gray-500 p-10 m-10 rounded-2xl  ">
            <h2 className="font-bold text-2xl text-center">{data.name}</h2>
              <p>Email : {data.company.name}</p>
              <Link className="btn" to={`/users/${data.id}`}>More Details</Link>
          </div>
        )
      }
    </div>
  );
};

export default Users;
