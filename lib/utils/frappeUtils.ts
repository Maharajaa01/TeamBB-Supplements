import { isUsingFrappe } from '@/lib/frappe.config'

/**
 * Check if Frappe backend is available and enabled
 */
export const isFrappeAvailable = (): boolean => {
  return isUsingFrappe()
}

/**
 * Transform Frappe Item to Product format
 */
export const transformFrappeItemToProduct = (frappeItem: Record<string, unknown>) => {
  return {
    id: frappeItem.name,
    name: frappeItem.item_name || frappeItem.name,
    category: frappeItem.item_group || 'Supplements',
    description: frappeItem.description || '',
    price: Number(frappeItem.standard_rate) || 0,
    featured: false,
    image: frappeItem.image || null,
    stock: Number(frappeItem.stock_qty) || 0,
  }
}

/**
 * Transform Frappe Sales Order to Order format
 */
export const transformFrappeSalesOrderToOrder = (frappeSalesOrder: Record<string, unknown>) => {
  return {
    id: frappeSalesOrder.name,
    customerName: frappeSalesOrder.customer_name || frappeSalesOrder.customer,
    email: frappeSalesOrder.contact_email || '',
    phone: frappeSalesOrder.contact_mobile || '',
    items: frappeSalesOrder.items || [],
    totalAmount: Number(frappeSalesOrder.rounded_total || frappeSalesOrder.total) || 0,
    status: frappeSalesOrder.docstatus === 1 ? 'confirmed' : 'pending',
    paymentLink: `https://payment.example.com/${frappeSalesOrder.name}`,
    createdAt: frappeSalesOrder.creation,
  }
}

/**
 * Validate Frappe configuration
 */
export const validateFrappeConfig = (): {
  isValid: boolean
  errors: string[]
} => {
  const errors: string[] = []

  if (!process.env.FRAPPE_BASE_URL) {
    errors.push('FRAPPE_BASE_URL is not set')
  }

  const hasKeyAuth =
    process.env.FRAPPE_API_KEY && process.env.FRAPPE_API_SECRET
  const hasUserAuth =
    process.env.FRAPPE_USERNAME && process.env.FRAPPE_PASSWORD
  const hasTokenAuth =
    process.env.FRAPPE_USE_TOKEN_AUTH === 'true' &&
    process.env.FRAPPE_AUTH_TOKEN

  if (!hasKeyAuth && !hasUserAuth && !hasTokenAuth) {
    errors.push(
      'No authentication method configured. Provide either API Key/Secret, Username/Password, or Auth Token'
    )
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Format Frappe date to ISO string
 */
export const formatFrappeDate = (frappeDate: string): string => {
  try {
    return new Date(frappeDate).toISOString()
  } catch {
    return new Date().toISOString()
  }
}

/**
 * Build Frappe filter query
 */
export const buildFrappeFilter = (
  field: string,
  operator: '=' | '!=' | '>' | '<' | 'like' | 'in' | 'not in',
  value: unknown
): [string, string, unknown] => {
  return [field, operator, value]
}

/**
 * Parse Frappe API error response
 */
export const parseFrappeError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'object' && error !== null) {
    const errorObj = error as Record<string, unknown>
    if (errorObj.message) {
      return String(errorObj.message)
    }
    if (errorObj.error) {
      return String(errorObj.error)
    }
  }

  return 'An unknown error occurred'
}

/**
 * Retry async operation with exponential backoff
 */
export const retryWithBackoff = async <T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  let lastError: Error | null = null

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await operation()
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      if (attempt < maxRetries - 1) {
        const backoffDelay = delay * Math.pow(2, attempt)
        await new Promise(resolve => setTimeout(resolve, backoffDelay))
      }
    }
  }

  throw lastError || new Error('Operation failed after maximum retries')
}

/**
 * Check if Frappe is running and accessible
 */
export const checkFrappeConnection = async (): Promise<boolean> => {
  if (!isUsingFrappe()) {
    return false
  }

  try {
    const response = await fetch(
      `${process.env.FRAPPE_BASE_URL}/api/method/frappe.client.get_list`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          doctype: 'Item',
          limit_page_length: 1,
        }),
      }
    )

    return response.ok
  } catch {
    return false
  }
}

/**
 * Log Frappe API call for debugging
 */
export const logFrappeCall = (
  method: string,
  endpoint: string,
  duration: number,
  success: boolean
): void => {
  const timestamp = new Date().toISOString()
  const status = success ? '✓' : '✗'
  console.log(
    `[${timestamp}] Frappe API ${status} ${method} ${endpoint} (${duration}ms)`
  )
}

/**
 * Convert cart items to Frappe sales order items
 */
export const convertCartToFrappeSalesOrderItems = (cartItems: Array<{
  id: string
  name: string
  price: number
  quantity: number
}>) => {
  return cartItems.map(item => ({
    item_code: item.id,
    qty: item.quantity,
    rate: item.price,
  }))
}
