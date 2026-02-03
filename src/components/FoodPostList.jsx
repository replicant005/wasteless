import { useEffect, useState } from "react";
import FoodPost from "./FoodPost";

export default function FoodPostList() {

// the compoent uses a state to keep a track of what food posts exists 
    const [foods, setFoods] = useState([]);

    // this runs after the compnents has been rendered not while it is being rendwerd 
    useEffect(() => {
        async function fetchFoods() {
            // here we make a call to the  api 
            const response = await fetch("http://localhost:3000/api/food");
            const data = await response.json();
            // set the foods state with the data we get from the api
            setFoods(data);

    }    fetchFoods(); }, []); // empty dependency array means this runs once when the component mounts

    return (
    <div>
      <h2>Food Near Expiry</h2>
      {foods.map((food) => (
        <FoodPost key={food.id} food={food} />
      ))}
    </div>
  );
}