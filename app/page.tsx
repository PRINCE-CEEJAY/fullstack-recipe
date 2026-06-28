import RecipeList from './features/RecipeList';

export default function Home() {
  return (
    <div className='flex flex-col justify-center items-center'>
      <h1>Homepage</h1>
      <RecipeList />
    </div>
  );
}
