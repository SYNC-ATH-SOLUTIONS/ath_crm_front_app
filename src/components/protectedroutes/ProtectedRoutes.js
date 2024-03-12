import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { GetLoggedInUser } from "../../apicalls/users";
import Header from "../user/Header";
import { useDispatch, useSelector } from "react-redux";
import {SetUser} from "../../redux/usersSlice";

const ProtectedRoutes = ({ children }) => {
  const navigate = useNavigate();
const dispatch =  useDispatch();
const {user} = useSelector((state) => state.users)

const getUser = async () => {
  try {
    const response = await GetLoggedInUser();
    if (response.success) {
      dispatch(SetUser(response.data)); // Use the correct case here
    } else {
      throw new Error(response.message);
    }
  } catch (error) {
    toast.error(error.message);
    localStorage.removeItem("token");
    navigate("/login");
  }
};

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUser();
    } else {
      navigate("/login");
    }
  }, []);

  return (
    <div>
      <Header />

      {children}
    </div>
  );
};

export default ProtectedRoutes;
