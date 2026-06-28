import { getRecipes } from '@/server/actions';
import RecipeCard from './RecipeCard';

export default async function RecipeList() {
  const recipes = await getRecipes();
  return (
    <div className='flex flex-col justify-center items-center w-full'>
      <h1 className='fancy uppercase'>List of available recipes</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
        {recipes?.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))
        ) : (
          <h1 className='animate-pulse'>Loading ...</h1>
        )}
      </div>
    </div>
  );
}
