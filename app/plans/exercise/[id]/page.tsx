import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ExerciseClient from './ExerciseClient';

const PLAN_IDS = ['0', '1'];

export function generateStaticParams() {
  return PLAN_IDS.map((id) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;

  return {
    title: `Exercise Plan ${id} | Detailed Longevity Workout`,
    description: "Detailed exercise plan for improving longevity, VO2 Max, strength, and overall fitness.",
    alternates: {
      canonical: `https://www.yourlongevityscore.com/plans/exercise/${id}`,
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function ExercisePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!PLAN_IDS.includes(id)) notFound();
  return <ExerciseClient id={id} />;
}