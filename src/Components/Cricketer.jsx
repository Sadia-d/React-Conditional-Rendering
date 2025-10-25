import React from 'react';

const Cricketer = ({crickter}) => {
    const {name , runs , role} = crickter
     return (
        <div className='border  px-2 border-amber-600 rounded-xl'>
           <h1>Name : {name}</h1>
          <p>Runs : {runs}</p>
          <p>Role : {role}</p>
        </div>
    );
};

export default Cricketer;