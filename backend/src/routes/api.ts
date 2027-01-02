import { Router } from 'express'
import { health } from '../controllers/health.ts'
export const api = Router()
api.get('/health', health)
