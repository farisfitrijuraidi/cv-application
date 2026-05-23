import React, { useState } from "react";

export const Header = ({user, onChange, onSubmit}) => {
    const [isSubmit, setIsSubmit] = useState(true);
    const handleSubmit = (e) => {
        onSubmit(e);
        setIsSubmit(false)
    }

    return (
        <>
            {isSubmit ? (
                <form onSubmit={handleSubmit}>
                    <input placeholder="First Name" type="text" name="firstName" value={user.firstName} onChange={onChange}/>
                    <input placeholder="Last Name" type="text" name="lastName" value={user.lastName} onChange={onChange}/>
                    <input placeholder="Email" type="email" name="email" value={user.email} onChange={onChange}/>
                    <input placeholder="Phone Number" type="tel" name="phoneNumber" value={user.phoneNumber} onChange={onChange}/>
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
        </>
        
    )
}