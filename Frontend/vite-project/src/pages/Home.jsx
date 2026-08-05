import React, { useContext } from 'react';
import Nav from '../component/Nav';
import Card from '../component/Card';
import { listingDataContext } from '../context/ListingContext';

const Home = () => {
  const { newlistdata } = useContext(listingDataContext);

  return (
    <div className='w-full min-h-screen bg-white'>
      {/* Navigation Header */}
      <Nav />

      {/* Listings Container */}
      <div className='w-full min-h-[77vh] flex items-center justify-center gap-6 flex-wrap mt-6 md:mt-8 px-4 pb-12'>
        {newlistdata && newlistdata.length > 0 ? (
          newlistdata.map((list) => (
            <Card 
              key={list._id} 
              title={list.title} 
              landmark={list.landmark} 
              city={list.city} 
              image1={list.image1} 
              image2={list.image2} 
              image3={list.image3} 
              rent={list.rent} 
              id={list._id} 
              rating={list.rating} 
              isBooked={list.isBooked} 
              host={list.host}
            />
          ))
        ) : (
          <p className='text-gray-500 text-lg mt-10'>No listings available.</p>
        )}
      </div>
    </div>
  );
};

export default Home;