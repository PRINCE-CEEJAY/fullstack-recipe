import { getRecipeById, getRecipes } from '@/server/actions';
import RecipeCard from './RecipeCard';

export default async function RecipeList() {
  const recipes = await getRecipes();
  const single = await getRecipeById(1);

  console.log(single);
  if (!recipes || recipes.length === 0) {
    return (
      <div className='flex flex-col justify-center items-center w-full'>
        <h1 className='fancy uppercase'>List of available recipes</h1>
        <h1 className='animate-pulse'>No recipes found.</h1>
      </div>
    );
  }
  return (
    <div className='flex flex-col justify-center items-center w-full'>
      <h1 className='fancy uppercase'>List of available recipes</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
          />
        ))}
      </div>
    </div>
  );
}
