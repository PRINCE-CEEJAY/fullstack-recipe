import { db } from '@/db/drizzle';
import { recipes } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function getRecipes() {
  const allRecipes = await db.select().from(recipes);
  return allRecipes;
}

export async function getRecipeById(id: number) {
  const recipe = await db
    .select()
    .from(recipes)
    .where(eq(recipes.id, id))
    .limit(1);
  return recipe[0];
}
