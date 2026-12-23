function Stats({MyCourses}) {

    const totalCourses = MyCourses.length;

    const freeCourses = MyCourses.filter((course) =>
       (course.price ?? 0) === 0
    ).length;

    const spicalCourses = MyCourses.filter((course) =>
       course.spical === true
    ).length;

    return (
   <>
    <div>Total Courses : {totalCourses}</div>
    <div>Free Courses : {freeCourses}</div>
    <div>Spical Courses : {spicalCourses}</div>
    </>

)
}



export default Stats