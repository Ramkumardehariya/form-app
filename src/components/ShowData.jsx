import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom';
import { addUser } from '../redux/slices/FormSlice';
import axios from 'axios';
import { postUser } from '../servives/apiServices';

const ShowData = () => {
    const formData = useSelector((state) => state.form.formData);
    const [userData, setUserData] = useState([]);

    
    async function postData(){
        try {
            console.log("formdata is: ", formData);
            const data = await axios.post("http://localhost:5000/api/v1/create",formData);
            console.log(data,"data send successfully");
        } catch (error) {
            console.log(error);
            console.log("Response Error:", error.response?.data);
        }
    }
    
    function submitHandler(e){
        e.preventDefault();
        postData();
        fetchData();
    }
    

    async function fetchData() {
        try {
            const data = await fetch("http://localhost:5000/api/v1/allUser");
            const res = await data.json();
            setUserData(res.response);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchData();
    },[])
  return (
    <div>
        <div>
            <button onClick={submitHandler}>Submit</button>
        </div>
        <div>
            {
                userData.length === 0 ? 
                (
                    <div>No Data Found</div>
                )
                :
                (
                    userData.map((user, index) => {
                        return (
                            <div key={index}>
                                <div>Full Name: {user.fullName}</div>
                                <div>Email: {user.email}</div>
                                <div>Zip Code: {user.zip}</div>
                                <div>Location: {user.location}</div>
                            </div>
                        )
                    })
                )
            }
        </div>
        <div>
            <NavLink to="/location">
                <button>Prev</button>
            </NavLink>
        </div>
    </div>
  )
}

export default ShowData