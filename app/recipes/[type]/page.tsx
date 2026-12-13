import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RecipeClient from './RecipeClient';

const RECIPE_TYPES = ['breakfast', 'lunch', 'dinner', 'snacks'];

export function generateStaticParams() {
  return RECIPE_TYPES.map((type) => ({ type }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  const formattedType = type.charAt(0).toUpperCase() + type.slice(1);

  return {
    title: `${formattedType} Recipe | Longevity Meal Plan`,
    description: `Healthy ${type} recipe ideas designed to support longevity, muscle maintenance, and overall metabolic health.`,
    alternates: {
      canonical: `https://www.yourlongevityscore.com/recipes/${type}`,
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function RecipePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!RECIPE_TYPES.includes(type)) notFound();
  return <RecipeClient type={type} />;
}