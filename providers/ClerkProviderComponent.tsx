import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import React from 'react';
export default function ClerkProviderComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <header className='flex justify-end items-center p-4 gap-4 h-16'>
        <Show when='signed-out'>
          <SignInButton />
          <SignUpButton>
            <button className='bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer'>
              Sign Up
            </button>
          </SignUpButton>
        </Show>
        <Show when='signed-in'>
          <h1>{currentUser.name}</h1>
        </Show>
      </header>
      {children}
    </ClerkProvider>
  );
}
