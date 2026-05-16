import React from "react";
import BookCrud from "../components/BookCrud";

function Home() {
  return (
    <div className="container">
      <div className="card">
        <BookCrud />
      </div>
    </div>
  );
}

export default Home;