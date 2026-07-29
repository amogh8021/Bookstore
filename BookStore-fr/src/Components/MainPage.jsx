import React, { useEffect, useState } from 'react';
import NavBar from './NavBar';
import HeroSection from './HeroSection';
import AuthorSection from "./AuthorSection";
import Recommendation from "./Recommendation";
import CaategorySection from "./CaategorySection";
import FeaturedBooks from "./FeaturedBooks";
import BestSellers from "./BestSellers";
import Offers from "../Pages/Offers";
import Services from "./Services";
import Testimonials from "./Testimonials";
import Newsletter from "./NewsLetter";
import Footer from "./Footer";
import { getBooks } from '../Services/bookService';
import { getImageUrl } from '../Services/utils';


const MainPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await getBooks();
        const responseData = response.data;
        const rawBooks = responseData.content || [];

        console.log(rawBooks)

        
        const formattedBooks = rawBooks.map((book) => ({

          ...book,
          imageUrl: getImageUrl(book.imageUrl)
      
        }));
        
        setBooks(formattedBooks);
        console.log(formattedBooks);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div>
      <NavBar />
      <HeroSection />
      <AuthorSection />
      
      <Recommendation books={books} />
      <CaategorySection />
      <FeaturedBooks books={books} />
      <BestSellers books={books} />
      <Offers />
      <Services />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default MainPage;