import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { updateField } from '../redux/slices/FormSlice';

const Location = () => {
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
                <p>Zip Code: </p>
                <input
                  type='text'
                  name='zip'
                  value={formData.zip}
                  placeholder='Enter your zip code'
                  onChange={changeHandler}
                />
            </label>
            <label>
                <p>Location: </p>
                <input
                  type='text'
                  name='location'
                  value={formData.location}
                  placeholder='Enter your location'
                  onChange={changeHandler}
                />
            </label>
        </div>

        <div>
            <NavLink to="/">
                <button>
                    Prev
                </button>
            </NavLink>
            <NavLink to="/show">
                <button>
                    Next
                </button>
            </NavLink>
        </div>
    </div>
  )
}

export default Location