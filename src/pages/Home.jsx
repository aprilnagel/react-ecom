import { useEffect, useState } from 'react'
import ProductList from '../components/ProductList/ProductList'

const Home = ({ favorites, toggleFavorite }) => {
  // API Call on page load to the all products endpoint on the dummyjson API
  // set a state variable 'products' to the data returned from the api call

  const [products, setProducts] = useState([]) // we use State when we want to show the data to the user in the UI. here we initialize products as an empty array because we expect to receive an array of products from the API.
  const [loading, setLoading] = useState(true) // we use loading state to show a loading indicator while the data is being fetched. we initialize it to true because when the component mounts, we start fetching data immediately.

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=10") // we await the fetch call to complete because it returns a promise. the promise resolves to the response object when the data is available. its not available immediately because fetching data from an external source takes time.
        const data = await response.json(); // we await the response.json() call to complete because it also returns a promise. the promise resolves to the parsed JSON data when the parsing is complete. the data is turned into a javascript object that we can work with.
        setProducts(data.products); // we set the products state variable to the products array from the data object. this will trigger a re-render of the component with the new data. productsData.products can be used because the api returns an object with a products property that contains the array of products. data.products is now an array of product objects, each containing details like id, title, description, price, etc. its the same as doing it as productsData.products. 
        setLoading(false);
      } catch (error) { // if there is an error during the fetch or parsing, we catch it here.
        console.error('Error fetching products:', error)
      } finally {
         // Set loading to false after the fetch attempt is complete, whether it succeeded or failed.
      }
    }
    fetchProducts() // Call the async function to fetch the products when the component mounts.
  }, []); // empty dependency array means this effect runs only once when the component mounts.it will only render again if the component is unmounted and remounted. mounted means the component is added to the DOM.


  return (
    <>
    {loading && <h2>Loading...</h2>}
    <ProductList products={products} favorites={favorites} toggleFavorite={toggleFavorite} />
    {/* we pass the products state variable as a prop to the ProductList component so it can display the list of products. we also pass favorites and toggleFavorite as props to manage favorite functionality within the ProductList component. */}
    </>
  )
}

export default Home