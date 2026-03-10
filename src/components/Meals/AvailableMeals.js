import { useEffect, useState } from "react";

import MealItem from "./MealItem/MealItem";
import Card from "../UI/Card";

import classes from "./AvailableMeals.module.css";

const DUMMY_MEALS = [
  {
    id: "m1",
    name: "Sushi",
    description: "Finest fish and veggies",
    price: 22.99,
  },
  {
    id: "m2",
    name: "Schnitzel",
    description: "A german specialty!",
    price: 16.5,
  },
  {
    id: "m3",
    name: "Barbecue Burger",
    description: "American raw, meaty burger",
    price: 12.99,
  },
  {
    id: "m4",
    name: "Green Bowl",
    description: "Healthy...and green...",
    price: 18.99,
  },
];

function AvailableMeals() {
  const [mealsData, setMealsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // simulate API loading
    setTimeout(() => {
      setMealsData(DUMMY_MEALS);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <section className={classes.MealsLoading}>
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section className={classes.meals}>
      <Card>
        {mealsData.map((meal) => (
          <MealItem
            key={meal.id}
            id={meal.id}
            name={meal.name}
            desc={meal.description}
            price={meal.price}
          />
        ))}
      </Card>
    </section>
  );
}

export default AvailableMeals;