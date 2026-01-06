import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import Spinner from "./components/Spinner";
import { apiUrl, filterData } from "./data";
import { toast } from "react-toastify"; // make sure react-toastify is installed
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [courses, setCourses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);


  async function fetchData() {
    setLoading(true);
    try {
      let response = await fetch(apiUrl);
      let outPut = await response.json();
      setCourses(outPut.data);
    } catch (error) {
      toast.error("Network me koi dikkat hai");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Filter Buttons */}
      <Filter filterData={filterData} 
      category={category}
      setCategory={setCategory}/>

      {/* Main Content */}
      <div className="center-container">
        {loading ? <Spinner /> : <Cards courses={courses}
        category={category} />}
      </div>
    </>
  );
}

export default App;
