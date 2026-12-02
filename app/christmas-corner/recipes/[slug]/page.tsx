import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecipeDetailClient from "@/components/christmas/RecipeDetailClient";
import {
  getRecipeBySlug,
  PUBLISHED_RECIPES,
  RECIPE_CHAPTERS,
} from "@/data/christmas/recipes";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PUBLISHED_RECIPES.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) {
    return { title: "Recipe Not Found" };
  }
  return {
    title: `${recipe.title} · The Christmas Table`,
    description: `${recipe.countryLabel} · ${recipe.dishType}. ${recipe.intro}`,
    openGraph: {
      title: `${recipe.title} | The Christmas Table`,
      description: recipe.intro,
      images: [recipe.image],
    },
  };
}

export default async function RecipePage({ params }: PageProps) {
  const { slug } = await params;
  const recipeIndex = PUBLISHED_RECIPES.findIndex((r) => r.slug === slug);

  if (recipeIndex === -1) {
    notFound();
  }

  const recipe = PUBLISHED_RECIPES[recipeIndex];
  const chapter = RECIPE_CHAPTERS.find((c) => c.id === recipe.chapterId);
  const prevRecipe =
    recipeIndex > 0 ? PUBLISHED_RECIPES[recipeIndex - 1] : undefined;
  const nextRecipe =
    recipeIndex < PUBLISHED_RECIPES.length - 1
      ? PUBLISHED_RECIPES[recipeIndex + 1]
      : undefined;

  return (
    <RecipeDetailClient
      recipe={recipe}
      chapter={chapter}
      prevRecipe={prevRecipe}
      nextRecipe={nextRecipe}
    />
  );
}
