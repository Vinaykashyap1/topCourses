import React, { useState } from 'react';
import Card from './Card';

export default function Cards({ courses, category }) {

  const [likedCourses, setLikedCourses] = useState([]);

  function getCourses() {
    if (category === "All") {
      let allCourses = [];
      Object.values(courses).forEach(array => {
        array.forEach(courseData => {
          allCourses.push(courseData);
        });
      });
      return allCourses;
    } else {
      return courses[category] || [];   // ✅ added fallback to avoid undefined
    }
  }

  // ye bhi likh skte h
  /*  function getCourses() {
    if (category === "All") {
      return Object.values(courses).flat();
    }
    return courses[category] || [];
  }
*/

  return (
    <div className="mt-6 mx-auto max-w-7xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center ml-[33px] ">
        {getCourses().map((course) => (
          <Card 
            key={course.id} 
            course={course}
            likedCourses={likedCourses}
            setLikedCourses={setLikedCourses} 
          />
        ))}
      </div>
    </div>
  );
}
