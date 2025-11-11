function Fruits(){
    const fruit=['apple','mango','guava'];

    return (
        <ul>
            {
                fruit.map((fr,index)=>(
                    <li key={index}>{fr}</li>
                ))
            }
        </ul>
    );

}

export default Fruits;