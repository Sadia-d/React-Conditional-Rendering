import React from 'react';

const Bowler = ({crickter}) => {
    const {name , runs , role} = crickter
    return (
        <div className='border-2 border-blue-600 py-3 px-3 rounded-xl'>
            <h1 className='text-2xl font-bold'> Name : {name}</h1>
            <p  className='text-xl font-medium'>Runs : {runs}</p>
            <h5 className='text-xl font-medium'>Role : {role} </h5>
        </div>
    );
};

export default Bowler;