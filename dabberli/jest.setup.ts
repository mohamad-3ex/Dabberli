import '@testing-library/jest-dom'

// Fixed based on missing feature from conversation
import { TextEncoder, TextDecoder } from 'util'
// @ts-ignore
if (typeof global.TextEncoder === 'undefined') global.TextEncoder = TextEncoder as any
// @ts-ignore
if (typeof global.TextDecoder === 'undefined') global.TextDecoder = TextDecoder as any