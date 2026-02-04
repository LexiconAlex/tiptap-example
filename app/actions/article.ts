"use server";

import prisma from "@/lib/prisma";

export async function createArticle(title: string, content: string) {
  const result = await prisma.article.create({
    data: {
      title,
      content,
    },
  });
  if (!result) {
    return false;
  }
  return true;
}

export async function getArticles() {
  return await prisma.article.findMany();
}
