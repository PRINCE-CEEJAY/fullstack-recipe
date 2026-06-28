// utils/seed.ts
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/neon-http';
import { recipes } from '@/db/schema';

// 1. Get the URL string
const connectionString = process.env.DATABASE_URL!;

if (!connectionString) {
  throw new Error('❌ DATABASE_URL is not set');
}

// 2. Pass the STRING directly to drizzle(), not the result of neon()
const db = drizzle(connectionString);

async function seed() {
  console.log('🌱 Fetching recipes...');

  const response = await fetch('https://dummyjson.com/recipes?limit=0');
  const data = await response.json();

  const recipesToInsert = data.recipes.map((recipe: any) => ({
    id: recipe.id,
    name: recipe.name,
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    prepTimeMinutes: recipe.prepTimeMinutes,
    cookTimeMinutes: recipe.cookTimeMinutes,
    servings: recipe.servings,
    difficulty: recipe.difficulty,
    cuisine: recipe.cuisine,
    caloriesPerServing: recipe.caloriesPerServing,
    tags: recipe.tags,
    userId: recipe.userId,
    image: recipe.image,
    rating: recipe.rating?.toString(),
    reviewCount: recipe.reviewCount,
    mealType: recipe.mealType,
  }));

  console.log(`🚀 Inserting ${recipesToInsert.length} recipes...`);

  await db
    .insert(recipes)
    .values(recipesToInsert)
    .onConflictDoNothing({ target: recipes.id });

  console.log('✅ Done!');
}

seed().catch(console.error);
