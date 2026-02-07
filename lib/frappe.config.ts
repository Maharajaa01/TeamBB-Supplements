// Frappe ERP Integration Configuration
export const frappeConfig = {
  enabled: process.env.FRAPPE_ENABLED === 'true',
  baseUrl: process.env.FRAPPE_BASE_URL || 'http://localhost:8000',
  apiKey: process.env.FRAPPE_API_KEY,
  apiSecret: process.env.FRAPPE_API_SECRET,
  username: process.env.FRAPPE_USERNAME,
  password: process.env.FRAPPE_PASSWORD,
  useTokenAuth: process.env.FRAPPE_USE_TOKEN_AUTH === 'true',
  authToken: process.env.FRAPPE_AUTH_TOKEN,
}

// Frappe DocTypes Configuration
export const frappeDocTypes = {
  item: 'Item',
  itemGroup: 'Item Group',
  customer: 'Customer',
  salesOrder: 'Sales Order',
  salesOrderItem: 'Sales Order Detail',
  payment: 'Payment Entry',
}

// Map our product categories to Frappe Item Groups
export const categoryMapping: Record<string, string> = {
  Protein: 'Protein Supplements',
  Supplements: 'General Supplements',
  'Amino Acids': 'Amino Acids',
  'Pre-Workout': 'Pre-Workout',
  Vitamins: 'Vitamins & Minerals',
}

export const isUsingFrappe = (): boolean => {
  return frappeConfig.enabled
}
