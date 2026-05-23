import './styles/App.css'
import React, { useState } from "react";
import { Header } from './components/Header.jsx';
import { Educational } from './components/Educational.jsx';
import { Experience } from './components/Experience.jsx';

export const App = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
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
    <div className='cv-container'>
      <Header user={user} onChange={handleChange} onSubmit={handleSubmit}/>
      <Educational onSubmit={handleSubmit}/>
      <Experience onSubmit={handleSubmit}/>
    </div>
  )
}