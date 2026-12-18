type Validator = {
  memory: WebAssembly.Memory
  get_buffer: () => number
  validate: (name: number, company: number, email: number, project: number, message: number) => number
}
const fields = ['Name', 'Company', 'email', 'Project type', 'Message']
const limits = [400, 400, 600, 128, 3600]
const options = ['Short-form ads', 'Product demos', 'Social content', 'Creative concepts']
const encoder = new TextEncoder()
let loading: Promise<Validator | null> | undefined

function loadValidator() {
  if (!loading) loading = (async () => {
    if (typeof WebAssembly === 'undefined') return null
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 1100)
    try {
      const response = await fetch('/wasm/contact-validator.wasm', { signal: controller.signal })
      if (!response.ok) return null
      const { instance } = await WebAssembly.instantiate(await response.arrayBuffer())
      const api = instance.exports as unknown as Validator
      return api.memory && api.get_buffer && api.validate ? api : null
    } catch {
      return null
    } finally {
      clearTimeout(timer)
    }
  })()
  return loading
}

export async function inquiryError(data: FormData): Promise<string> {
  const values = fields.map(f => String(data.get(f) ?? '').trim())
  const bytes = values.map(value => encoder.encode(value))
  const total = bytes.reduce((n, field) => n + field.length, 0)
  if (total > 4096) return 'That brief is a bit long. Shorten the project details and try again.'
  const fallback = () => bytes.reduce((bad, bytes, i) =>
    bad | ((!bytes.length || bytes.length > limits[i] || (i === 3 && !options.includes(values[i]))) ? 1 << i : 0), 0)
  const api = await loadValidator()
  let mask = 0
  if (api) {
    const start = api.get_buffer()
    const memory = new Uint8Array(api.memory.buffer)
    let offset = start
    for (const field of bytes) {
      memory.set(field, offset)
      offset += field.length
    }
    try {
      mask = api.validate(bytes[0].length, bytes[1].length, bytes[2].length, bytes[3].length, bytes[4].length)
    } finally {
      memory.fill(0, start, offset)
    }
  } else {
    mask = fallback()
  }
  if (!mask) return ''
  const label = fields.find((_, index) => mask & (1 << index))
  return 'Check the ' + (label ?? 'project').toLowerCase() + ' field and try again.'
}
