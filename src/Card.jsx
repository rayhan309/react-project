import './App.css'
const Card = ({data}) => {
    const {name, email, address, phone, company, id} = data;
    
    
    const calls = (num) => {
        alert(`Call you: ${num}!`)
    }

    return (
       <div className='card'>
        <h1>Sriale on: {id}</h1>
        <h2>name: {name}</h2>
        <p>company: {company.name}</p>
        <p>address: {address.city}</p>
        <p>phone: {phone}</p>
        <p>email: {email}</p>
        <button id={id} onClick={() => calls(phone) } className='btn'>call</button>
       </div>
    );
};

export default Card;
// {
//     "id": 2,
//     "name": "Ervin Howell",
//     "username": "Antonette",
//     "email": "Shanna@melissa.tv",
//     "address": {
//         "street": "Victor Plains",
//         "suite": "Suite 879",
//         "city": "Wisokyburgh",
//         "zipcode": "90566-7771",
//         "geo": {
//             "lat": "-43.9509",
//             "lng": "-34.4618"
//         }
//     },
//     "phone": "010-692-6593 x09125",
//     "website": "anastasia.net",
//     "company": {
//         "name": "Deckow-Crist",
//         "catchPhrase": "Proactive didactic contingency",
//         "bs": "synergize scalable supply-chains"
//     }
// }