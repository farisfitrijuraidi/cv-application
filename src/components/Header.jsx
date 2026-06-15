import React, { useState } from "react";
import '../styles/Header.css'

export const Header = ({user, onChange, onSave, headerHasSaved}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave('header', true);
    };
    const handleEdit = () => {
        onSave('header', false);
    };

    return (
        <div className="header-container">              
            <div className="header-personal">
                <h2>PERSONAL INFORMATION</h2>
                {headerHasSaved === true ? <button onClick={handleEdit}>Edit</button> : null}
            </div>
            <form onSubmit={handleSubmit}>
                <label>
                    First Name
                    <input type="text" name="firstName" value={user.firstName} onChange={onChange} disabled={headerHasSaved} required/>
                </label>
                <label>
                    Last Name
                    <input type="text" name="lastName" value={user.lastName} onChange={onChange} disabled={headerHasSaved} required/>
                </label>
                <label>
                    Email
                    <input type="email" name="email" value={user.email} onChange={onChange} disabled={headerHasSaved} required/>
                </label>
                <label>
                    Phone Number
                    <input type="tel" name="phoneNumber" value={user.phoneNumber} onChange={onChange} disabled={headerHasSaved} required/>
                </label>
                <label>
                    Location
                    <input type="text" name="location" value={user.location} onChange={onChange} disabled={headerHasSaved} required/>
                </label>
                <button id="header" className="header-button" disabled={headerHasSaved}>Save</button>
            </form>
        </div>
    )
}