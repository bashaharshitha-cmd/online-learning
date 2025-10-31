import React from "react";

// Sample review data
const reviews = [
  {
    name: "Alice Johnson",
    photo: "/images/m1.png",
    review: "This platform helped me learn React from scratch. Amazing content and instructors!",
    rating: 5,
  },
  {
    name: "Mark Smith",
    photo: "/images/m2.png",
    review: "I loved the interactive courses. Very engaging and well-structured.",
    rating: 4,
  },
  {
    name: "Sophia Lee",
    photo: "/images/w1.png",
    review: "The best online learning platform I've used. Highly recommend!",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className="bg-gradient-to-b from-purple-50 via-pink-50 to-blue-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
          What Our Learners Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-3xl"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-pink-300 mb-4">
                <img
                  src={review.photo}
                  alt={review.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-gray-900">{review.name}</h3>

              <p className="text-gray-700 mb-4 italic relative before:content-['“'] before:text-3xl before:absolute before:-left-2 before:-top-2">
                {review.review}
              </p>

              <div className="flex space-x-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={`text-2xl ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
