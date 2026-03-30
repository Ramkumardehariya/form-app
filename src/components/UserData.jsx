import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { updateField } from '../redux/slices/FormSlice';

const UserData = () => {
    const formData = useSelector((state) => state.form.formData);
    const dispatch = useDispatch();

    function changeHandler(e){
        const {name, value} = e.target;
        dispatch(updateField({name, value}));
    }

  return (
    <div>
        <div>
            <label>
                <p>Full Name: </p>
                <input
                  type='text'
                  name='fullName'
                  value={formData.fullName}
                  placeholder='Enter your full Name'
                  onChange={changeHandler}
                />
            </label>
            <label>
                <p>Email: </p>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  placeholder='Enter your email'
                  onChange={changeHandler}
                />
            </label>
        </div>

        <div>
            <NavLink to="/location">
                <button>
                    Next
                </button>
            </NavLink>
        </div>
    </div>
  )
}

export default UserData