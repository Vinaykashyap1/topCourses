import React from 'react';

export default function Filter({ filterData ,category,setCategory}) {

  function filterHandler(title){
    setCategory(title);
  }
  return (
    <div className='filter'>
      {filterData.map((data) => (
        <button key={data.id} className='filter1' onClick={() => filterHandler(data.title)}>{data.title}</button>
      ))}
    </div>
  );
}
  