import { use } from "react";
import Card from "./Card";

const User = ({data}) => {
    const datas = use(data)
    return (
        <>
        {
            datas.map(data => <Card key={data.id} data={data}></Card>)
        }
        </>
    );
};
export default User;