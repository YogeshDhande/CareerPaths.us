import React from 'react'
import PopularCourses from '../components/courses/PopularCourses';
import TopCourses from '../components/courses/TopCourses';
import CourseHeroSection from '../components/courses/CourseHeroSection';
import VideoSection from '../components/courses/VideoSection';
import CategorySection from '../components/courses/CategorySection';
import FeaturedCourses from '../components/courses/FeaturedCourses';
import CourseActionBox from '../components/courses/CourseActionBox';
import FreeCourses from '../components/courses/FreeCourses';
import CourseActionBox2 from '../components/courses/CourseActionBox2';

const CoursesPage = () => {
  return (
    <div className="mb-2"     >
      
      <CourseHeroSection/>
      <VideoSection/>
      <CategorySection/>
      <FeaturedCourses/>
      <CourseActionBox/>
      <FreeCourses/>
      <CourseActionBox2/>
    </div>
  )
}

export default CoursesPage;