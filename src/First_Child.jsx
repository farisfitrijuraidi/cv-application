// import { ListItem } from './ListItem';
// import { getImageUrl } from "./utils";
// import { ListItem } from './Second_Child.jsx';
import { useState } from 'react';

// export const List = ({animals}) => {
//     return (
//         <ul>
//             {animals.map(animal => {
//                 return animal.startsWith('L') ? <ListItem key={animal} animal={animal}/> : null;
//             })}
//         </ul>
//     )
// }

// export const List = ({typePerson, title}) => {
//     return (
//         <>
//             <h2>{title}</h2>
//             {typePerson.map(person =>
//                 <li key={person.id}>
//                     <img
//                         src={getImageUrl(person)}
//                         alt={person.name}
//                     />
//                     <p>
//                         <b>{person.name}:</b>
//                         {' ' + person.profession + ' '}
//                         known for {person.accomplishment}
//                     </p>
//                 </li>
//             )}
//         </>  
//     )
// }

// export const FirstChild = ({recipes}) => {
//     return (
//         <>
//             <h2>{recipes.name}</h2>
//             <ul>
//                 {recipes.ingredients.map(item =>
//                     <ListItem key={item} ingredients={item}/>
//                 )}
//             </ul>
//         </>
//     )
// }

// export const Button = () => {
//     const [following, setFollowing] = useState(false);

//     const handleChange = () => {
//         setFollowing(!following)
//     }

//     return (
//         <button onClick={handleChange} style={{following ? backgroundColor='blue' : }}>{following ? 'Following' : 'Follow'}</button>
//     )
// }