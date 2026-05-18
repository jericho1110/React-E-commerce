import React from 'react';
import Landing from '../Landing';
import Featured from '../Featured';
import Discounted from '../Discounted';
import Explore from '../Explore';
import Highlights from '../Highlights';

const Home = () => {
    return (
        <>
            <Landing />
            <Highlights />
            <Featured />
            <Discounted />
            <Explore />
        </>
    );
}

export default Home;