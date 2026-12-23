import ProductCard from "./assets/Components/ProductCard";
import Courses from "./assets/Components/Courses";
import Stats from "./assets/Components/coursesStates";
import Counter from "./assets/Components/Counter";

import "./App.css";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [spicalCourse, setSpicalCourse] = useState(false);

  const allFilters = Courses.filter((course) => {

    if (!course.title.toLocaleLowerCase().includes(search.toLocaleLowerCase())) return false;

    if (typeFilter === "free" && course.price !== 0) return false;
    
    if (typeFilter === "paid" && course.price === 0) return false;
    
    if (spicalCourse === "spical" && !course.spical) return false;

    return true;
  });

  function resetFilters(){
setSearch("")
setTypeFilter("all")
setSpicalCourse(false)
  }

  return (
    <>
      <Stats MyCourses={allFilters} />
      <div className="container-cards" id="courses">

        {allFilters.map((course) => {
          return <ProductCard key={course.id} {...course} />;
        })}
      </div>
      <Counter Courses={Courses} />

      <br />
      <label htmlFor="search">search</label>
      <input
        type="text"
        id="search"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
      value={typeFilter}
      onChange={(e)=> setTypeFilter(e.target.value)}
      >
        <option value="all">All courses</option>
        <option value="free">Free courses</option>
        <option value="Paid">Paid courses</option>
      </select>
      <label htmlFor="spicalCourse"><input
        type="checkbox"
        checked={spicalCourse}
        onChange={(e) => setSpicalCourse(e.target.checked)}
      /> Spical Course</label>
      <br />
      <br />
      <button type="button" onClick={resetFilters} disabled={search === "" && typeFilter ==="all" && !spicalCourse}>Reset Filters</button>
    </>
  );
}

export default App;
