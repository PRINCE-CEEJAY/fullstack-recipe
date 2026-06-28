import { Button } from '@/components/ui/button';
import { Recipe } from '@/db/schema';
import Image from 'next/image';

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div className='flex flex-col p-2 items-center justify-center rounded-lg bg-primary/30 backdrop-blur-lg shadow-lg text-foreground m-2 text-center scale-97 hover:scale-100 duration-200 transiiton-all'>
      <h2>{recipe.name}</h2>
      <Image
        src={recipe.image || ''}
        alt={recipe.name}
        width={200}
        height={200}
      />
      <Button
        className='cursor-pointer'
        size={'lg'}
      >
        Add to Cart
      </Button>
    </div>
  );
}
