// src/actions/recipes.ts
'use server';

import { db } from '@/db/drizzle';
import {
  recipes,
  type NewRecipe,
  insertRecipeSchema,
  updateRecipeSchema,
} from '@/db/schema';
import { eq, asc, desc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

// --- CREATE ---
export async function createRecipe(formData: FormData) {
  const rawData = Object.fromEntries(formData);

  // Validate input
  const parsed = insertRecipeSchema.safeParse(rawData);

  if (!parsed.success) {
    return { error: 'Validation failed', details: parsed.error.flatten() };
  }

  try {
    const [newRecipe] = await db
      .insert(recipes)
      .values(parsed.data as NewRecipe)
      .returning();

    revalidatePath('/recipes'); // Refresh the list page
    redirect(`/recipes/${newRecipe.id}`); // Redirect to detail page
  } catch (error) {
    console.error('Database error:', error);
    return { error: 'Failed to create recipe' };
  }
}

// --- READ (All) ---
export async function getRecipes() {
  try {
    const allRecipes = await db
      .select()
      .from(recipes)
      .orderBy(desc(recipes.id));

    return allRecipes;
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}

// --- READ (One) ---
export async function getRecipeById(id: number) {
  try {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, id));

    return recipe || null;
  } catch (error) {
    console.error('Fetch error:', error);
    return null;
  }
}

// --- UPDATE ---
export async function updateRecipe(id: number, formData: FormData) {
  const rawData = Object.fromEntries(formData);

  // Validate partial input
  const parsed = updateRecipeSchema.safeParse(rawData);

  if (!parsed.success) {
    return { error: 'Validation failed', details: parsed.error.flatten() };
  }

  try {
    const [updated] = await db
      .update(recipes)
      .set(parsed.data)
      .where(eq(recipes.id, id))
      .returning();

    revalidatePath('/recipes');
    revalidatePath(`/recipes/${id}`);
    return { success: true, data: updated };
  } catch (error) {
    console.error('Update error:', error);
    return { error: 'Failed to update recipe' };
  }
}

// --- DELETE ---
export async function deleteRecipe(id: number) {
  try {
    await db.delete(recipes).where(eq(recipes.id, id));

    revalidatePath('/recipes');
    return { success: true };
  } catch (error) {
    console.error('Delete error:', error);
    return { error: 'Failed to delete recipe' };
  }
}
