import React from 'react';
import SectionLeft from '../leftsection/SectionLeft';
import SectionRIght from '../rightsection/SectionRIght';

const Page = () => {
    return (
        <div className='flex gap-10 px-22 py-5 '>
            <SectionLeft/>
            <SectionRIght/>
        </div>
    );
}

export default Page;
