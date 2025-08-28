"use client";

import Image from "next/image";
import Link from "next/link";
import useFetchUsers from "./hooks/useFetchUsers";

export default function Home() {
  const { users, loading, error } = useFetchUsers();

  return (
    <div className="bg-green-100 text-center pt-20">
      <h1 className="text-pink-900 text-[50px]">Intro to Next.js</h1>
      <p className="mb-10">We are learning Typescript and Tailwind.css</p>
      <Link href={"/about"} className="bg-amber-700 p-2  text-white  rounded-md ">About Us </Link>
      <div>
        {loading && <h3>...Loading</h3>}
        {error && <h3>{error}</h3>}
        <div className="grid grid-cols-5 ml-10 p-5 gap-5 mt-10">
          {users.map(user => (
            <div key={user.id} className="border border-gray-400 p-3 w-70">
              <Image alt={user.id + " image"} src={user.image} width={200} height={200}  className="ml-7"/>
              <h3>First Name: {user.firstName}</h3>
              <h3>Last Name: {user.lastName}</h3>
              <h3>User Name: {user.username}</h3>
              <h3>Age: {user.age}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
