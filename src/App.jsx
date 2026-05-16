import './App.css'
import React, { useState } from "react";
import { Header } from './Header.jsx';
import { Educational } from './Educational.jsx';
import { Experience } from './Experience.jsx';

export const App = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  })
 
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <>
      <Header user={user} onChange={handleChange} onSubmit={handleSubmit}/>
      <Educational />
      <Experience />
    </>
  )
}