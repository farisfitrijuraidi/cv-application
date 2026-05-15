import './App.css'
// import { Button } from './First_Child.jsx';
// import { recipes } from './Second_Child.jsx';

// export const App = () => {
//   const animals = ['Lion', 'Tiger', 'Cat', 'Mouse', 'Lizard', 'Iguana', 'Lamprey'];
//   return (
//     <div>
//       <h1>Animals: </h1>
//       <List animals={animals} />
//     </div>
//   )
// }

// export const App = () => {
//   const chemist = people.filter(person => person.profession === 'chemist');
//   const everyoneElse = people.filter(person => person.profession !== 'chemist');

//   return (
//     <>
//       <h1>Scientist</h1>
//       <ul>
//         <List typePerson={chemist} title='Chemist'/>
//         <List typePerson={everyoneElse} title='Everyone Else'/>
//       </ul>
//     </>  
//   )
// }

// const recipes = [{
//   id: 'greek-salad',
//   name: 'Greek Salad',
//   ingredients: ['tomatoes', 'cucumber', 'onion', 'olives', 'feta']
// }, {
//   id: 'hawaiian-pizza',
//   name: 'Hawaiian Pizza',
//   ingredients: ['pizza crust', 'pizza sauce', 'mozzarella', 'ham', 'pineapple']
// }, {
//   id: 'hummus',
//   name: 'Hummus',
//   ingredients: ['chickpeas', 'olive oil', 'garlic cloves', 'lemon', 'tahini']
// }];

// Make a list of recipes from this array! For each recipe in the array, display its name as an <h2> and list its ingredients in a <ul>.

// export const App = () => {
//   return (
//     <div>
//       <h1>Recipes</h1>
//       {recipes.map(obj => 
//         <FirstChild key={obj.id} recipes={obj} />
//       )}
//     </div>
//   );
// }

// This RecipeList component contains two nested map calls. To simplify it, extract a Recipe component from it which will accept id, name, and ingredients props. 
// Where do you place the outer key and why?

// export default function RecipeList() {
//   return (
//     <div>
//       <h1>Recipes</h1>
//       {recipes.map(recipe =>
//         <div key={recipe.id}>
//           <h2>{recipe.name}</h2>
//           <ul>
//             {recipe.ingredients.map(ingredient =>
//               <li key={ingredient}>
//                 {ingredient}
//               </li>
//             )}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// export const App = () => {
//   return (
//     <Button />
//   )
// }

// This variable lives completely outside the component
// let guestCount = 0;

// export const App = () => {
//   // The component secretly changes the outside variable while drawing the screen!
//   guestCount = guestCount + 1;

//   return <h1>Guest number: {guestCount}</h1>;
// }

import React, { useState } from "react";
// import "./App.css";

// const COLORS = ["pink", "green", "blue", "yellow", "purple"];

// export const App = () => {
//   const [backgroundColor, setBackgroundColor] = useState(COLORS[0]);
//   const [counter, setCounter] = useState(0);

//   const onButtonClick = (color) => () => {
//     setBackgroundColor(color);
//     if (color !== backgroundColor) {
//       setCounter(counter + 1);
//     }
//   };

//   return (
//     <div
//       className="App"
//       style={{
//         backgroundColor,
//       }}
//     >
//       {COLORS.map((color) => (
//         <button
//           type="button"
//           key={color}
//           onClick={onButtonClick(color)}
//           className={backgroundColor === color ? "selected" : ""}
//         >
//           {color}
//         </button>
//       ))}
//       <span>{counter}</span>
//     </div>
//   );
// }

export const App = () => {
  const [user, setUser] = useState({ firstname: '', lastname: '' });
  const fullName = user.firstname + ' ' + user.lastname;

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name] : e.target.value
    })
  }

  return (
    <>
      <h1>{fullName}</h1>
      <form>
        <label>
          First Name: {' '}
          <input placeholder='First Name' name='firstname' value={user.firstname} onChange={handleChange}> 
          </input>
          Last Name: {' '}
          <input placeholder='Last Name' name='lastname' value={user.lastname} onChange={handleChange}>
          </input>
        </label>
      </form>
    </>
  );
}
