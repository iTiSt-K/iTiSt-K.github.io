import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'

export const collections = {
  posts: defineCollection({
    loader: glob({base:'./src/content/posts', pattern:'**/*.md'}),
    schema: z.object({
      title:z.string().min(1), summary:z.string().min(1),
      date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      category:z.string().min(1), tags:z.array(z.string()).default([]),
      author:z.string().default('iTiSt'), originalTitle:z.string().optional(),
      draft:z.boolean().default(false)
    })
  })
}
