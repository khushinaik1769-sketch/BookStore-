import React from "react";

import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedCourses from "./FeaturedCourses";
import PopularCourses from "./PopularCourses";
import WhyChooseUs from "./WhyChooseUs";
import Statistics from "./Statistics";
import Testimonials from "./Testimonials";

import Newsletter from "./Newsletter";

function Course() {
  return (
    <div className="bg-base-100 text-base-content">

      {/* Hero Section */}
      <Hero />

      {/* Categories */}
      <Categories />

      {/* Featured Courses */}
      <FeaturedCourses />

      {/* Popular Courses */}
      <PopularCourses />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Statistics */}
      <Statistics />

      {/* Student Reviews */}
      <Testimonials />

      

      {/* Newsletter */}
      <Newsletter />

    </div>
  );
}

export default Course;