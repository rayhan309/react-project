import { Suspense } from "react";
import User from "./User";

const usersData = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    return res.json();
}

const data = usersData()

const Users = () => {
    return (
        <div style={{border: '2px solid yellow', borderRadius: '13px', margin: '10px'}}>
            <h2 style={{textAlign: 'center'}}>hello users!</h2>
        <Suspense fallback={<h1>Data Loading.....</h1>}>
            <User data={data}></User>
        </Suspense>
        </div>  
    )
}
export default Users;