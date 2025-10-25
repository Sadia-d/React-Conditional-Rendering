import React, { use } from 'react';
import Cricketer from './Cricketer';

const Crickters = ({crickterData}) => {
        const crickters = use(crickterData)
    return (
        <div className='grid grid-cols-3 gap-5 py-5 px-10'>
            {
                crickters.map((crickter)=> <Cricketer crickter={crickter} ></Cricketer>)
            }
        </div>
    );
};

export default Crickters;