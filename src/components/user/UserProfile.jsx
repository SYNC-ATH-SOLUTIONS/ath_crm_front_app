import React from "react";
import { useSelector } from "react-redux";

const UserProfile = () => {
  const { user } = useSelector((state) => state.users);
  return (
    <div>
      {user?.firstName} {user?.lastName} Profile details
    </div>
  );
};

export default UserProfile;
