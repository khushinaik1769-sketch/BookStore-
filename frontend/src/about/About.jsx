import React from "react";

function About() {
  return (
    <section className="py-16 px-6 md:px-12 bg-base-200">

      <div className="max-w-7xl mx-auto">


        {/* Hero Section */}

        <div className="grid md:grid-cols-2 gap-10 items-center">


          <div>

            <h1 className="text-5xl font-bold text-pink-600">
              About Our Bookstore
            </h1>


            <p className="mt-6 text-gray-600 leading-7">
              Welcome to Book World, your trusted destination for discovering
              amazing books. We provide a wide collection of fiction,
              self-help, business, technology, and educational books for
              every type of reader.
            </p>


            <button className="btn btn-primary mt-6">
              Explore Books
            </button>


          </div>



          <div>

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=700"
              alt="bookstore"
              className="rounded-2xl shadow-xl"
            />

          </div>


        </div>





        {/* Our Story */}

        <div className="mt-20 text-center">


          <h2 className="text-4xl font-bold text-pink-600">
            Our Story
          </h2>


          <p className="mt-5 text-gray-600 max-w-4xl mx-auto">

            Started with a passion for books, Book World aims to connect
            readers with the knowledge and imagination hidden inside every
            book. Our goal is to make reading simple, affordable, and
            enjoyable for everyone.

          </p>


        </div>





        {/* Mission Vision */}


        <div className="grid md:grid-cols-2 gap-8 mt-16">


          <div className="card bg-base-100 shadow-xl p-8">

            <h3 className="text-2xl font-bold text-pink-600">
              🎯 Our Mission
            </h3>


            <p className="mt-4 text-gray-600">

              To provide high-quality books at affordable prices and create
              a better reading experience for book lovers.

            </p>

          </div>





          <div className="card bg-base-100 shadow-xl p-8">


            <h3 className="text-2xl font-bold text-pink-600">
              🌟 Our Vision
            </h3>


            <p className="mt-4 text-gray-600">

              To become a trusted online bookstore where every reader can
              easily find their favorite books.

            </p>


          </div>


        </div>






        {/* Why Choose Us */}


        <div className="mt-20">


          <h2 className="text-4xl font-bold text-center text-pink-600">
            Why Choose Us?
          </h2>



          <div className="grid md:grid-cols-4 gap-6 mt-10">


            <div className="card bg-base-100 shadow-xl p-6 text-center">

              <h3 className="text-xl font-bold">
                📚 Huge Collection
              </h3>

              <p className="mt-3 text-gray-500">
                Thousands of books from different categories.
              </p>

            </div>




            <div className="card bg-base-100 shadow-xl p-6 text-center">

              <h3 className="text-xl font-bold">
                💰 Affordable Price
              </h3>

              <p className="mt-3 text-gray-500">
                Best books at reasonable prices.
              </p>

            </div>





            <div className="card bg-base-100 shadow-xl p-6 text-center">

              <h3 className="text-xl font-bold">
                🚚 Fast Delivery
              </h3>

              <p className="mt-3 text-gray-500">
                Quick and safe delivery service.
              </p>

            </div>





            <div className="card bg-base-100 shadow-xl p-6 text-center">

              <h3 className="text-xl font-bold">
                ⭐ Trusted Service
              </h3>

              <p className="mt-3 text-gray-500">
                Loved by thousands of readers.
              </p>

            </div>


          </div>


        </div>







        {/* Statistics */}


        <div className="stats shadow w-full mt-20 flex flex-col md:flex-row">


          <div className="stat place-items-center">

            <div className="stat-title">
              Books Available
            </div>

            <div className="stat-value text-pink-600">
              10K+
            </div>

          </div>



          <div className="stat place-items-center">

            <div className="stat-title">
              Happy Readers
            </div>

            <div className="stat-value text-pink-600">
              50K+
            </div>

          </div>



          <div className="stat place-items-center">

            <div className="stat-title">
              Categories
            </div>

            <div className="stat-value text-pink-600">
              20+
            </div>

          </div>



          <div className="stat place-items-center">

            <div className="stat-title">
              Years Experience
            </div>

            <div className="stat-value text-pink-600">
              5+
            </div>

          </div>


        </div>



      </div>

    </section>
  );
}

export default About;