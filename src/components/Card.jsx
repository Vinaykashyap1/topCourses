import React from 'react';
import { FcLike, FcLikePlaceholder} from 'react-icons/fc';
import { toast } from 'react-toastify';

export default function Card({ course,likedCourses,setLikedCourses }) {

  function clickHandler(){
    if(likedCourses.includes(course.id)){
        setLikedCourses( (prev) => prev.filter((cid) => (cid !==course.id)));
        toast.warning("Like removed");
    }
    else{
      if(likedCourses.length === 0){
        setLikedCourses([course.id]);

      }
      else{
        setLikedCourses((prev) => [...prev, course.id]);

      }
      toast.success("Likes Successfully");
    }
  }
  return (
    <div className="w-72 bg-white shadow-md rounded-lg overflow-hidden p-4 ">
      {/* Image */}
      <div className="flex justify-center">
        <img 
          src={course.image?.url || course.image} 
          alt={course.title} 
          className="w-full h-40 object-cover rounded-md"
        />
      </div>

      {/* Like button */}
      <div className="flex justify-end mt-2">
        <button className="text-xl hover:scale-110 transition" onClick={clickHandler}>
            {!likedCourses.includes(course.id)? <FcLikePlaceholder/> : <FcLike />}
        </button>
      </div>

      {/* Text content */}
      <div className="mt-2">
        <p className="font-bold text-lg text-black">{course.title}</p>
        <br></br>
        <p className="text-gray-600 text-sm">
        {course.description.length > 100 
          ? course.description.slice(0, 100) + "..." 
          : course.description}
        </p>

      </div>
    </div>
  );
}
