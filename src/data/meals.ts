export interface Ingredient {
  name: string;
  amount: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTime: number;
  ingredients: Ingredient[];
  image: string;
}

export interface MealSlot {
  current: number;
  alternatives: Meal[];
}

export type MealType = 'breakfast' | 'lunch' | 'dinner';
export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner'];

export const DAILY_TARGETS = {
  calories: 2200,
  protein: 150,
  carbs: 250,
  fat: 75,
};

const breakfastMeals: Meal[][] = [
  [
    { id: 'b1a', name: 'Greek Yogurt Parfait', calories: 380, protein: 28, carbs: 42, fat: 12, prepTime: 5, ingredients: [{ name: 'Greek yogurt', amount: '200g' }, { name: 'Granola', amount: '40g' }, { name: 'Mixed berries', amount: '100g' }, { name: 'Honey', amount: '1 tbsp' }, { name: 'Chia seeds', amount: '1 tsp' }], image: 'greek yogurt parfait berries' },
    { id: 'b1b', name: 'Avocado Toast & Eggs', calories: 420, protein: 22, carbs: 35, fat: 24, prepTime: 10, ingredients: [{ name: 'Sourdough bread', amount: '2 slices' }, { name: 'Avocado', amount: '1/2' }, { name: 'Eggs', amount: '2' }, { name: 'Cherry tomatoes', amount: '4' }, { name: 'Red pepper flakes', amount: 'pinch' }], image: 'avocado toast poached eggs' },
    { id: 'b1c', name: 'Protein Smoothie Bowl', calories: 350, protein: 32, carbs: 38, fat: 8, prepTime: 8, ingredients: [{ name: 'Whey protein', amount: '1 scoop' }, { name: 'Frozen banana', amount: '1' }, { name: 'Spinach', amount: '1 cup' }, { name: 'Almond milk', amount: '200ml' }, { name: 'Peanut butter', amount: '1 tbsp' }], image: 'smoothie bowl toppings' },
  ],
  [
    { id: 'b2a', name: 'Overnight Oats', calories: 410, protein: 18, carbs: 58, fat: 14, prepTime: 5, ingredients: [{ name: 'Rolled oats', amount: '80g' }, { name: 'Almond milk', amount: '200ml' }, { name: 'Maple syrup', amount: '1 tbsp' }, { name: 'Walnuts', amount: '20g' }, { name: 'Banana', amount: '1/2' }], image: 'overnight oats jar' },
    { id: 'b2b', name: 'Veggie Omelette', calories: 340, protein: 26, carbs: 8, fat: 24, prepTime: 12, ingredients: [{ name: 'Eggs', amount: '3' }, { name: 'Bell pepper', amount: '1/2' }, { name: 'Mushrooms', amount: '50g' }, { name: 'Spinach', amount: '1 cup' }, { name: 'Feta cheese', amount: '30g' }], image: 'veggie omelette plate' },
    { id: 'b2c', name: 'Banana Pancakes', calories: 390, protein: 20, carbs: 52, fat: 12, prepTime: 15, ingredients: [{ name: 'Banana', amount: '1' }, { name: 'Oat flour', amount: '60g' }, { name: 'Eggs', amount: '2' }, { name: 'Baking powder', amount: '1 tsp' }, { name: 'Blueberries', amount: '50g' }], image: 'banana pancakes blueberries' },
  ],
  [
    { id: 'b3a', name: 'Egg & Spinach Wrap', calories: 370, protein: 24, carbs: 32, fat: 16, prepTime: 10, ingredients: [{ name: 'Whole wheat tortilla', amount: '1' }, { name: 'Scrambled eggs', amount: '2' }, { name: 'Spinach', amount: '1 cup' }, { name: 'Cheddar cheese', amount: '20g' }, { name: 'Salsa', amount: '2 tbsp' }], image: 'breakfast wrap eggs' },
    { id: 'b3b', name: 'Açaí Bowl', calories: 360, protein: 12, carbs: 56, fat: 10, prepTime: 8, ingredients: [{ name: 'Açaí packet', amount: '1' }, { name: 'Banana', amount: '1' }, { name: 'Granola', amount: '30g' }, { name: 'Coconut flakes', amount: '10g' }, { name: 'Strawberries', amount: '50g' }], image: 'acai bowl toppings' },
    { id: 'b3c', name: 'Cottage Cheese Toast', calories: 320, protein: 28, carbs: 30, fat: 10, prepTime: 5, ingredients: [{ name: 'Rye bread', amount: '2 slices' }, { name: 'Cottage cheese', amount: '150g' }, { name: 'Cucumber', amount: '1/2' }, { name: 'Everything seasoning', amount: '1 tsp' }, { name: 'Dill', amount: 'fresh' }], image: 'cottage cheese toast cucumber' },
  ],
  [
    { id: 'b4a', name: 'Protein Waffles', calories: 400, protein: 30, carbs: 44, fat: 12, prepTime: 15, ingredients: [{ name: 'Protein powder', amount: '1 scoop' }, { name: 'Oat flour', amount: '60g' }, { name: 'Egg whites', amount: '3' }, { name: 'Baking powder', amount: '1 tsp' }, { name: 'Maple syrup', amount: '1 tbsp' }], image: 'protein waffles berries' },
    { id: 'b4b', name: 'Smoked Salmon Bagel', calories: 430, protein: 28, carbs: 40, fat: 18, prepTime: 8, ingredients: [{ name: 'Whole wheat bagel', amount: '1' }, { name: 'Smoked salmon', amount: '60g' }, { name: 'Cream cheese', amount: '30g' }, { name: 'Capers', amount: '1 tsp' }, { name: 'Red onion', amount: '2 slices' }], image: 'smoked salmon bagel' },
    { id: 'b4c', name: 'Chia Pudding', calories: 310, protein: 14, carbs: 36, fat: 14, prepTime: 5, ingredients: [{ name: 'Chia seeds', amount: '40g' }, { name: 'Coconut milk', amount: '200ml' }, { name: 'Mango', amount: '100g' }, { name: 'Vanilla extract', amount: '1 tsp' }, { name: 'Honey', amount: '1 tsp' }], image: 'chia pudding mango' },
  ],
  [
    { id: 'b5a', name: 'Turkey Breakfast Bowl', calories: 380, protein: 32, carbs: 28, fat: 16, prepTime: 12, ingredients: [{ name: 'Ground turkey', amount: '100g' }, { name: 'Sweet potato', amount: '100g' }, { name: 'Eggs', amount: '1' }, { name: 'Avocado', amount: '1/4' }, { name: 'Hot sauce', amount: '1 tsp' }], image: 'breakfast bowl sweet potato' },
    { id: 'b5b', name: 'Peanut Butter Toast', calories: 360, protein: 16, carbs: 38, fat: 18, prepTime: 5, ingredients: [{ name: 'Whole grain bread', amount: '2 slices' }, { name: 'Peanut butter', amount: '2 tbsp' }, { name: 'Banana', amount: '1/2' }, { name: 'Honey', amount: '1 tsp' }, { name: 'Cinnamon', amount: 'pinch' }], image: 'peanut butter toast banana' },
    { id: 'b5c', name: 'Shakshuka', calories: 340, protein: 20, carbs: 22, fat: 20, prepTime: 20, ingredients: [{ name: 'Eggs', amount: '2' }, { name: 'Canned tomatoes', amount: '200g' }, { name: 'Bell pepper', amount: '1/2' }, { name: 'Onion', amount: '1/2' }, { name: 'Feta cheese', amount: '30g' }], image: 'shakshuka eggs tomato' },
  ],
  [
    { id: 'b6a', name: 'Berry Protein Shake', calories: 320, protein: 34, carbs: 30, fat: 8, prepTime: 3, ingredients: [{ name: 'Whey protein', amount: '1.5 scoops' }, { name: 'Mixed berries', amount: '150g' }, { name: 'Oat milk', amount: '250ml' }, { name: 'Flax seeds', amount: '1 tbsp' }, { name: 'Ice', amount: '1 cup' }], image: 'berry protein shake' },
    { id: 'b6b', name: 'French Toast', calories: 420, protein: 22, carbs: 48, fat: 16, prepTime: 15, ingredients: [{ name: 'Brioche bread', amount: '2 slices' }, { name: 'Eggs', amount: '2' }, { name: 'Cinnamon', amount: '1 tsp' }, { name: 'Vanilla extract', amount: '1 tsp' }, { name: 'Maple syrup', amount: '1 tbsp' }], image: 'french toast berries' },
    { id: 'b6c', name: 'Granola Bowl', calories: 380, protein: 16, carbs: 52, fat: 14, prepTime: 3, ingredients: [{ name: 'Granola', amount: '60g' }, { name: 'Greek yogurt', amount: '150g' }, { name: 'Banana', amount: '1/2' }, { name: 'Almonds', amount: '15g' }, { name: 'Honey', amount: '1 tsp' }], image: 'granola bowl yogurt' },
  ],
  [
    { id: 'b7a', name: 'Eggs Benedict', calories: 450, protein: 26, carbs: 30, fat: 26, prepTime: 20, ingredients: [{ name: 'English muffin', amount: '1' }, { name: 'Eggs', amount: '2' }, { name: 'Canadian bacon', amount: '2 slices' }, { name: 'Hollandaise sauce', amount: '2 tbsp' }, { name: 'Chives', amount: 'fresh' }], image: 'eggs benedict brunch' },
    { id: 'b7b', name: 'Tropical Smoothie', calories: 340, protein: 24, carbs: 46, fat: 8, prepTime: 5, ingredients: [{ name: 'Protein powder', amount: '1 scoop' }, { name: 'Pineapple', amount: '100g' }, { name: 'Mango', amount: '100g' }, { name: 'Coconut water', amount: '250ml' }, { name: 'Spinach', amount: '1 cup' }], image: 'tropical smoothie glass' },
    { id: 'b7c', name: 'Breakfast Burrito', calories: 480, protein: 28, carbs: 42, fat: 22, prepTime: 15, ingredients: [{ name: 'Flour tortilla', amount: '1 large' }, { name: 'Scrambled eggs', amount: '2' }, { name: 'Black beans', amount: '60g' }, { name: 'Cheese', amount: '30g' }, { name: 'Avocado', amount: '1/4' }], image: 'breakfast burrito plate' },
  ],
];

const lunchMeals: Meal[][] = [
  [
    { id: 'l1a', name: 'Grilled Chicken Salad', calories: 480, protein: 42, carbs: 22, fat: 24, prepTime: 15, ingredients: [{ name: 'Chicken breast', amount: '150g' }, { name: 'Mixed greens', amount: '100g' }, { name: 'Cherry tomatoes', amount: '80g' }, { name: 'Avocado', amount: '1/2' }, { name: 'Olive oil dressing', amount: '2 tbsp' }], image: 'grilled chicken salad' },
    { id: 'l1b', name: 'Tuna Poke Bowl', calories: 520, protein: 38, carbs: 52, fat: 16, prepTime: 15, ingredients: [{ name: 'Sushi-grade tuna', amount: '120g' }, { name: 'Sushi rice', amount: '150g' }, { name: 'Edamame', amount: '50g' }, { name: 'Cucumber', amount: '1/2' }, { name: 'Soy sauce', amount: '2 tbsp' }], image: 'tuna poke bowl' },
    { id: 'l1c', name: 'Mediterranean Wrap', calories: 460, protein: 28, carbs: 42, fat: 20, prepTime: 10, ingredients: [{ name: 'Whole wheat wrap', amount: '1' }, { name: 'Hummus', amount: '60g' }, { name: 'Grilled chicken', amount: '100g' }, { name: 'Roasted peppers', amount: '50g' }, { name: 'Feta cheese', amount: '30g' }], image: 'mediterranean wrap plate' },
  ],
  [
    { id: 'l2a', name: 'Quinoa Power Bowl', calories: 510, protein: 28, carbs: 58, fat: 18, prepTime: 20, ingredients: [{ name: 'Quinoa', amount: '100g' }, { name: 'Roasted chickpeas', amount: '80g' }, { name: 'Sweet potato', amount: '100g' }, { name: 'Kale', amount: '50g' }, { name: 'Tahini dressing', amount: '2 tbsp' }], image: 'quinoa bowl vegetables' },
    { id: 'l2b', name: 'Turkey Club Sandwich', calories: 490, protein: 36, carbs: 38, fat: 22, prepTime: 10, ingredients: [{ name: 'Whole grain bread', amount: '3 slices' }, { name: 'Turkey breast', amount: '100g' }, { name: 'Bacon', amount: '2 strips' }, { name: 'Lettuce & tomato', amount: '50g' }, { name: 'Mayo', amount: '1 tbsp' }], image: 'turkey club sandwich' },
    { id: 'l2c', name: 'Asian Noodle Salad', calories: 440, protein: 22, carbs: 54, fat: 16, prepTime: 15, ingredients: [{ name: 'Rice noodles', amount: '100g' }, { name: 'Shrimp', amount: '80g' }, { name: 'Edamame', amount: '50g' }, { name: 'Carrots', amount: '1' }, { name: 'Peanut sauce', amount: '2 tbsp' }], image: 'asian noodle salad' },
  ],
  [
    { id: 'l3a', name: 'Salmon Rice Bowl', calories: 540, protein: 36, carbs: 48, fat: 22, prepTime: 20, ingredients: [{ name: 'Salmon fillet', amount: '130g' }, { name: 'Brown rice', amount: '150g' }, { name: 'Broccoli', amount: '80g' }, { name: 'Soy sauce', amount: '1 tbsp' }, { name: 'Sesame seeds', amount: '1 tsp' }], image: 'salmon rice bowl broccoli' },
    { id: 'l3b', name: 'Chicken Caesar Wrap', calories: 480, protein: 34, carbs: 36, fat: 22, prepTime: 10, ingredients: [{ name: 'Tortilla wrap', amount: '1' }, { name: 'Grilled chicken', amount: '120g' }, { name: 'Romaine lettuce', amount: '50g' }, { name: 'Parmesan', amount: '20g' }, { name: 'Caesar dressing', amount: '2 tbsp' }], image: 'chicken caesar wrap' },
    { id: 'l3c', name: 'Lentil Soup & Bread', calories: 420, protein: 24, carbs: 56, fat: 10, prepTime: 25, ingredients: [{ name: 'Red lentils', amount: '100g' }, { name: 'Carrots', amount: '1' }, { name: 'Onion', amount: '1' }, { name: 'Cumin', amount: '1 tsp' }, { name: 'Sourdough bread', amount: '1 slice' }], image: 'lentil soup bread' },
  ],
  [
    { id: 'l4a', name: 'Steak Burrito Bowl', calories: 580, protein: 40, carbs: 52, fat: 24, prepTime: 20, ingredients: [{ name: 'Flank steak', amount: '120g' }, { name: 'Brown rice', amount: '150g' }, { name: 'Black beans', amount: '80g' }, { name: 'Corn salsa', amount: '60g' }, { name: 'Guacamole', amount: '40g' }], image: 'burrito bowl steak' },
    { id: 'l4b', name: 'Caprese Panini', calories: 460, protein: 24, carbs: 40, fat: 22, prepTime: 10, ingredients: [{ name: 'Ciabatta bread', amount: '1' }, { name: 'Fresh mozzarella', amount: '80g' }, { name: 'Tomato', amount: '1' }, { name: 'Basil', amount: 'fresh' }, { name: 'Balsamic glaze', amount: '1 tbsp' }], image: 'caprese panini sandwich' },
    { id: 'l4c', name: 'Thai Green Curry', calories: 520, protein: 30, carbs: 48, fat: 24, prepTime: 25, ingredients: [{ name: 'Chicken thigh', amount: '120g' }, { name: 'Coconut milk', amount: '100ml' }, { name: 'Green curry paste', amount: '2 tbsp' }, { name: 'Jasmine rice', amount: '150g' }, { name: 'Thai basil', amount: 'fresh' }], image: 'thai green curry rice' },
  ],
  [
    { id: 'l5a', name: 'Falafel Plate', calories: 500, protein: 22, carbs: 56, fat: 22, prepTime: 20, ingredients: [{ name: 'Falafel', amount: '4 pieces' }, { name: 'Hummus', amount: '60g' }, { name: 'Pita bread', amount: '1' }, { name: 'Tabbouleh', amount: '80g' }, { name: 'Pickled turnips', amount: '30g' }], image: 'falafel plate hummus' },
    { id: 'l5b', name: 'Shrimp Tacos', calories: 440, protein: 30, carbs: 38, fat: 18, prepTime: 15, ingredients: [{ name: 'Shrimp', amount: '120g' }, { name: 'Corn tortillas', amount: '3' }, { name: 'Cabbage slaw', amount: '60g' }, { name: 'Lime crema', amount: '2 tbsp' }, { name: 'Cilantro', amount: 'fresh' }], image: 'shrimp tacos lime' },
    { id: 'l5c', name: 'Greek Grain Bowl', calories: 470, protein: 26, carbs: 50, fat: 20, prepTime: 15, ingredients: [{ name: 'Farro', amount: '100g' }, { name: 'Grilled chicken', amount: '100g' }, { name: 'Cucumber', amount: '1/2' }, { name: 'Kalamata olives', amount: '30g' }, { name: 'Tzatziki', amount: '3 tbsp' }], image: 'greek grain bowl' },
  ],
  [
    { id: 'l6a', name: 'BBQ Chicken Pizza', calories: 560, protein: 34, carbs: 58, fat: 22, prepTime: 20, ingredients: [{ name: 'Pizza dough', amount: '1 portion' }, { name: 'Chicken breast', amount: '100g' }, { name: 'BBQ sauce', amount: '3 tbsp' }, { name: 'Red onion', amount: '1/4' }, { name: 'Mozzarella', amount: '60g' }], image: 'bbq chicken pizza' },
    { id: 'l6b', name: 'Cobb Salad', calories: 480, protein: 36, carbs: 16, fat: 32, prepTime: 15, ingredients: [{ name: 'Grilled chicken', amount: '120g' }, { name: 'Hard-boiled egg', amount: '1' }, { name: 'Bacon', amount: '2 strips' }, { name: 'Blue cheese', amount: '30g' }, { name: 'Mixed greens', amount: '100g' }], image: 'cobb salad plate' },
    { id: 'l6c', name: 'Veggie Stir Fry', calories: 420, protein: 18, carbs: 52, fat: 16, prepTime: 15, ingredients: [{ name: 'Tofu', amount: '120g' }, { name: 'Mixed vegetables', amount: '200g' }, { name: 'Soy sauce', amount: '2 tbsp' }, { name: 'Brown rice', amount: '150g' }, { name: 'Sesame oil', amount: '1 tsp' }], image: 'vegetable stir fry tofu' },
  ],
  [
    { id: 'l7a', name: 'Lobster Roll', calories: 520, protein: 32, carbs: 40, fat: 24, prepTime: 15, ingredients: [{ name: 'Lobster meat', amount: '120g' }, { name: 'Brioche bun', amount: '1' }, { name: 'Mayo', amount: '1 tbsp' }, { name: 'Celery', amount: '1 stalk' }, { name: 'Lemon juice', amount: '1 tbsp' }], image: 'lobster roll brioche' },
    { id: 'l7b', name: 'Chicken Shawarma', calories: 500, protein: 38, carbs: 42, fat: 20, prepTime: 20, ingredients: [{ name: 'Chicken thigh', amount: '150g' }, { name: 'Pita bread', amount: '1' }, { name: 'Garlic sauce', amount: '2 tbsp' }, { name: 'Pickles', amount: '30g' }, { name: 'Tomato', amount: '1/2' }], image: 'chicken shawarma plate' },
    { id: 'l7c', name: 'Mushroom Risotto', calories: 480, protein: 16, carbs: 62, fat: 18, prepTime: 30, ingredients: [{ name: 'Arborio rice', amount: '100g' }, { name: 'Mixed mushrooms', amount: '150g' }, { name: 'Parmesan', amount: '30g' }, { name: 'White wine', amount: '50ml' }, { name: 'Vegetable broth', amount: '400ml' }], image: 'mushroom risotto plate' },
  ],
];

const dinnerMeals: Meal[][] = [
  [
    { id: 'd1a', name: 'Herb-Crusted Salmon', calories: 520, protein: 42, carbs: 28, fat: 26, prepTime: 25, ingredients: [{ name: 'Salmon fillet', amount: '180g' }, { name: 'Asparagus', amount: '100g' }, { name: 'Quinoa', amount: '80g' }, { name: 'Lemon', amount: '1/2' }, { name: 'Fresh herbs', amount: 'mixed' }], image: 'herb crusted salmon asparagus' },
    { id: 'd1b', name: 'Chicken Stir Fry', calories: 480, protein: 38, carbs: 42, fat: 18, prepTime: 20, ingredients: [{ name: 'Chicken breast', amount: '150g' }, { name: 'Mixed vegetables', amount: '200g' }, { name: 'Soy sauce', amount: '2 tbsp' }, { name: 'Brown rice', amount: '150g' }, { name: 'Ginger', amount: '1 tsp' }], image: 'chicken stir fry vegetables' },
    { id: 'd1c', name: 'Beef Tacos', calories: 540, protein: 34, carbs: 44, fat: 26, prepTime: 20, ingredients: [{ name: 'Ground beef', amount: '120g' }, { name: 'Corn tortillas', amount: '3' }, { name: 'Lettuce', amount: '50g' }, { name: 'Cheese', amount: '30g' }, { name: 'Salsa', amount: '3 tbsp' }], image: 'beef tacos fresh' },
  ],
  [
    { id: 'd2a', name: 'Lean Beef Steak', calories: 560, protein: 46, carbs: 32, fat: 28, prepTime: 25, ingredients: [{ name: 'Sirloin steak', amount: '180g' }, { name: 'Sweet potato', amount: '150g' }, { name: 'Green beans', amount: '100g' }, { name: 'Garlic butter', amount: '1 tbsp' }, { name: 'Rosemary', amount: 'fresh' }], image: 'grilled steak sweet potato' },
    { id: 'd2b', name: 'Shrimp Pasta', calories: 520, protein: 32, carbs: 56, fat: 18, prepTime: 20, ingredients: [{ name: 'Whole wheat pasta', amount: '100g' }, { name: 'Shrimp', amount: '120g' }, { name: 'Cherry tomatoes', amount: '80g' }, { name: 'Garlic', amount: '3 cloves' }, { name: 'Olive oil', amount: '1 tbsp' }], image: 'shrimp pasta tomato' },
    { id: 'd2c', name: 'Stuffed Bell Peppers', calories: 440, protein: 28, carbs: 38, fat: 20, prepTime: 30, ingredients: [{ name: 'Bell peppers', amount: '2' }, { name: 'Ground turkey', amount: '100g' }, { name: 'Brown rice', amount: '80g' }, { name: 'Tomato sauce', amount: '100ml' }, { name: 'Cheese', amount: '40g' }], image: 'stuffed bell peppers' },
  ],
  [
    { id: 'd3a', name: 'Teriyaki Chicken', calories: 500, protein: 38, carbs: 48, fat: 16, prepTime: 25, ingredients: [{ name: 'Chicken thigh', amount: '150g' }, { name: 'Teriyaki sauce', amount: '3 tbsp' }, { name: 'Jasmine rice', amount: '150g' }, { name: 'Broccoli', amount: '100g' }, { name: 'Sesame seeds', amount: '1 tsp' }], image: 'teriyaki chicken rice' },
    { id: 'd3b', name: 'Baked Cod & Veggies', calories: 420, protein: 40, carbs: 30, fat: 14, prepTime: 25, ingredients: [{ name: 'Cod fillet', amount: '180g' }, { name: 'Zucchini', amount: '1' }, { name: 'Cherry tomatoes', amount: '80g' }, { name: 'Olive oil', amount: '1 tbsp' }, { name: 'Lemon', amount: '1/2' }], image: 'baked cod vegetables' },
    { id: 'd3c', name: 'Lamb Kofta Plate', calories: 540, protein: 34, carbs: 40, fat: 28, prepTime: 25, ingredients: [{ name: 'Ground lamb', amount: '120g' }, { name: 'Couscous', amount: '100g' }, { name: 'Tzatziki', amount: '3 tbsp' }, { name: 'Red onion', amount: '1/4' }, { name: 'Mint', amount: 'fresh' }], image: 'lamb kofta plate' },
  ],
  [
    { id: 'd4a', name: 'Chicken Parmesan', calories: 540, protein: 40, carbs: 42, fat: 24, prepTime: 30, ingredients: [{ name: 'Chicken breast', amount: '150g' }, { name: 'Marinara sauce', amount: '100ml' }, { name: 'Mozzarella', amount: '60g' }, { name: 'Whole wheat spaghetti', amount: '80g' }, { name: 'Parmesan', amount: '20g' }], image: 'chicken parmesan pasta' },
    { id: 'd4b', name: 'Tofu Curry', calories: 460, protein: 24, carbs: 50, fat: 20, prepTime: 25, ingredients: [{ name: 'Firm tofu', amount: '150g' }, { name: 'Coconut milk', amount: '100ml' }, { name: 'Curry paste', amount: '2 tbsp' }, { name: 'Basmati rice', amount: '150g' }, { name: 'Spinach', amount: '50g' }], image: 'tofu curry rice' },
    { id: 'd4c', name: 'Pork Tenderloin', calories: 480, protein: 42, carbs: 28, fat: 22, prepTime: 30, ingredients: [{ name: 'Pork tenderloin', amount: '160g' }, { name: 'Roasted potatoes', amount: '120g' }, { name: 'Brussels sprouts', amount: '100g' }, { name: 'Apple cider glaze', amount: '2 tbsp' }, { name: 'Thyme', amount: 'fresh' }], image: 'pork tenderloin roasted' },
  ],
  [
    { id: 'd5a', name: 'Grilled Tuna Steak', calories: 460, protein: 44, carbs: 24, fat: 22, prepTime: 20, ingredients: [{ name: 'Tuna steak', amount: '180g' }, { name: 'Mixed salad', amount: '100g' }, { name: 'Olive tapenade', amount: '2 tbsp' }, { name: 'New potatoes', amount: '100g' }, { name: 'Lemon', amount: '1/2' }], image: 'grilled tuna steak salad' },
    { id: 'd5b', name: 'Chicken Fajitas', calories: 500, protein: 36, carbs: 42, fat: 22, prepTime: 20, ingredients: [{ name: 'Chicken breast', amount: '150g' }, { name: 'Bell peppers', amount: '2' }, { name: 'Onion', amount: '1' }, { name: 'Flour tortillas', amount: '2' }, { name: 'Sour cream', amount: '2 tbsp' }], image: 'chicken fajitas sizzling' },
    { id: 'd5c', name: 'Eggplant Parmesan', calories: 420, protein: 20, carbs: 40, fat: 22, prepTime: 35, ingredients: [{ name: 'Eggplant', amount: '1 large' }, { name: 'Marinara sauce', amount: '150ml' }, { name: 'Mozzarella', amount: '80g' }, { name: 'Breadcrumbs', amount: '40g' }, { name: 'Basil', amount: 'fresh' }], image: 'eggplant parmesan baked' },
  ],
  [
    { id: 'd6a', name: 'Duck Breast & Greens', calories: 520, protein: 38, carbs: 26, fat: 30, prepTime: 30, ingredients: [{ name: 'Duck breast', amount: '160g' }, { name: 'Mixed greens', amount: '100g' }, { name: 'Orange glaze', amount: '2 tbsp' }, { name: 'Wild rice', amount: '80g' }, { name: 'Pecans', amount: '20g' }], image: 'duck breast orange glaze' },
    { id: 'd6b', name: 'Fish & Chips', calories: 560, protein: 32, carbs: 52, fat: 26, prepTime: 25, ingredients: [{ name: 'Cod fillet', amount: '150g' }, { name: 'Potatoes', amount: '200g' }, { name: 'Peas', amount: '80g' }, { name: 'Tartar sauce', amount: '2 tbsp' }, { name: 'Lemon', amount: '1/2' }], image: 'fish and chips plate' },
    { id: 'd6c', name: 'Veggie Lasagna', calories: 480, protein: 24, carbs: 48, fat: 22, prepTime: 40, ingredients: [{ name: 'Lasagna sheets', amount: '4' }, { name: 'Ricotta', amount: '100g' }, { name: 'Spinach', amount: '100g' }, { name: 'Marinara sauce', amount: '150ml' }, { name: 'Mozzarella', amount: '60g' }], image: 'vegetable lasagna slice' },
  ],
  [
    { id: 'd7a', name: 'Rack of Lamb', calories: 580, protein: 42, carbs: 30, fat: 34, prepTime: 35, ingredients: [{ name: 'Lamb rack', amount: '200g' }, { name: 'Roasted vegetables', amount: '150g' }, { name: 'Mashed potatoes', amount: '120g' }, { name: 'Mint sauce', amount: '2 tbsp' }, { name: 'Rosemary', amount: 'fresh' }], image: 'rack of lamb roasted' },
    { id: 'd7b', name: 'Sushi Platter', calories: 480, protein: 28, carbs: 62, fat: 12, prepTime: 30, ingredients: [{ name: 'Sushi rice', amount: '200g' }, { name: 'Salmon', amount: '80g' }, { name: 'Tuna', amount: '60g' }, { name: 'Nori sheets', amount: '3' }, { name: 'Wasabi & ginger', amount: 'to taste' }], image: 'sushi platter assorted' },
    { id: 'd7c', name: 'Pasta Primavera', calories: 440, protein: 18, carbs: 58, fat: 16, prepTime: 20, ingredients: [{ name: 'Penne pasta', amount: '100g' }, { name: 'Zucchini', amount: '1' }, { name: 'Bell pepper', amount: '1' }, { name: 'Cherry tomatoes', amount: '80g' }, { name: 'Parmesan', amount: '20g' }], image: 'pasta primavera vegetables' },
  ],
];

export function generateWeeklyPlan(): Record<DayOfWeek, Record<MealType, MealSlot>> {
  const plan: any = {};
  DAYS.forEach((day, i) => {
    plan[day] = {
      breakfast: { current: 0, alternatives: breakfastMeals[i] },
      lunch: { current: 0, alternatives: lunchMeals[i] },
      dinner: { current: 0, alternatives: dinnerMeals[i] },
    };
  });
  return plan;
}
