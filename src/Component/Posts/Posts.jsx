import React from 'react';
import { useLoaderData } from 'react-router';

const Posts = () => {
  const posts = useLoaderData()
  return (
    <div className=" max-w-300 grid grid-cols-3  min-w-screen text-center">
      {
        posts.map(data => 
          <div key={data.id} className='bg-gray-200 p-10 m-10 rounded-2xl'>
            <h1 className='text-2xl font-bold'>{data.title}</h1>
            <p>{data.body}</p>
          </div>
        )
      }
    </div>
  );
};

export default Posts;