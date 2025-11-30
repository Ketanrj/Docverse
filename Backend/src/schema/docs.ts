import * as z from 'zod'
// import {Document} from '@prisma/client'
// import { User } from '@prisma/client'

export const docSchema = z.object({
    id: z.string(),
    title : z.string(),
    content: z.json(),
})