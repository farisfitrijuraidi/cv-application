import React, { useState } from "react";
import '../styles/Header.css'

export const Header = ({user, onChange, onSubmit}) => {
    const [isSubmit, setIsSubmit] = useState(true);
    const handleSubmit = (e) => {
        onSubmit(e);
        setIsSubmit(false)
    }

    return (
        <div className="header-container">
            <h2>Personal Information</h2>
            {isSubmit ? (
                <form onSubmit={handleSubmit}>
                    <label>
                        First Name
                        <input type="text" name="firstName" value={user.firstName} onChange={onChange}/>
                    </label>
                    <label>
                        Last Name
                        <input type="text" name="lastName" value={user.lastName} onChange={onChange}/>
                    </label>
                    <label>
                        Email
                        <input type="email" name="email" value={user.email} onChange={onChange}/>
                    </label>
                    <label>
                        Phone Number
                        <input type="tel" name="phoneNumber" value={user.phoneNumber} onChange={onChange}/>
                    </label>
                    <button>Submit</button>
                </form>) : (
                <div>
                    <p>{user.firstName}</p>
                    <p>{user.lastName}</p>
                    <p>{user.email}</p>
                    <p>{user.phoneNumber}</p>
                    <button onClick={() => setIsSubmit(true)}>Edit</button>
                </div>
                )
            }
        </div>
        
    )
}