import { frappeConfig, frappeDocTypes, categoryMapping } from '@/lib/frappe.config'

interface FrappeRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers?: Record<string, string>
  body?: Record<string, unknown> | string
  params?: Record<string, string | number>
}

class FrappeService {
  private baseUrl: string
  private apiKey: string | undefined
  private apiSecret: string | undefined
  private authToken: string | undefined
  private useTokenAuth: boolean

  constructor() {
    this.baseUrl = frappeConfig.baseUrl
    this.apiKey = frappeConfig.apiKey
    this.apiSecret = frappeConfig.apiSecret
    this.authToken = frappeConfig.authToken
    this.useTokenAuth = frappeConfig.useTokenAuth
  }

  private buildUrl(endpoint: string, params?: Record<string, string | number>): string {
    const url = new URL(endpoint, this.baseUrl)
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value))
      })
    }
    return url.toString()
  }

  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    if (this.useTokenAuth && this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`
    } else if (this.apiKey && this.apiSecret) {
      headers['Authorization'] = `token ${this.apiKey}:${this.apiSecret}`
    }

    return headers
  }

  async request(
    endpoint: string,
    options: FrappeRequestOptions = {}
  ): Promise<Record<string, unknown>> {
    const {
      method = 'GET',
      headers = {},
      body,
      params,
    } = options

    const url = this.buildUrl(endpoint, params)

    try {
      const response = await fetch(url, {
        method,
        headers: {
          ...this.getAuthHeaders(),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(
          `Frappe API error: ${response.status} ${JSON.stringify(errorData)}`
        )
      }

      const data = await response.json()
      return data.message || data
    } catch (error) {
      console.error('[Frappe Service] Request error:', error)
      throw error
    }
  }

  // Products/Items Methods
  async getProducts(
    filters?: Record<string, unknown>,
    fields?: string[],
    pageSize: number = 100
  ): Promise<Record<string, unknown>[]> {
    const params: Record<string, string | number> = {
      limit_page_length: pageSize,
    }

    const fieldList = fields || [
      'name',
      'item_name',
      'item_group',
      'description',
      'standard_rate',
      'image',
      'stock_qty',
    ]

    let endpoint = `/api/resource/${frappeDocTypes.item}`

    if (filters && Object.keys(filters).length > 0) {
      endpoint += '?'
      Object.entries(filters).forEach(([key, value], index) => {
        if (index > 0) endpoint += '&'
        endpoint += `filters=${encodeURIComponent(JSON.stringify([[key, '=', value]]))}`
      })
    }

    const response = await this.request(endpoint, { params })
    return (response.data as Record<string, unknown>[]) || []
  }

  async getProduct(itemName: string): Promise<Record<string, unknown>> {
    const endpoint = `/api/resource/${frappeDocTypes.item}/${itemName}`
    return this.request(endpoint)
  }

  async getProductsByCategory(category: string): Promise<Record<string, unknown>[]> {
    const itemGroup = categoryMapping[category] || category
    return this.getProducts({ item_group: itemGroup })
  }

  async searchProducts(
    searchQuery: string,
    fields?: string[]
  ): Promise<Record<string, unknown>[]> {
    const endpoint = `/api/method/frappe.client.get_list`
    const response = await this.request(endpoint, {
      method: 'POST',
      body: {
        doctype: frappeDocTypes.item,
        filters: {
          or_filters: [
            ['item_name', 'like', `%${searchQuery}%`],
            ['description', 'like', `%${searchQuery}%`],
          ],
        },
        fields: fields || ['name', 'item_name', 'item_group', 'standard_rate'],
      },
    })
    return (response as Record<string, unknown>[]) || []
  }

  // Customer Methods
  async createCustomer(customerData: Record<string, unknown>): Promise<Record<string, unknown>> {
    const endpoint = `/api/resource/${frappeDocTypes.customer}`
    return this.request(endpoint, {
      method: 'POST',
      body: customerData,
    })
  }

  async getOrCreateCustomer(
    email: string,
    customerName: string
  ): Promise<Record<string, unknown>> {
    try {
      const endpoint = `/api/resource/${frappeDocTypes.customer}/${email}`
      return await this.request(endpoint)
    } catch {
      // Customer doesn't exist, create one
      return this.createCustomer({
        customer_name: customerName,
        email_id: email,
        customer_type: 'Individual',
      })
    }
  }

  // Sales Order Methods
  async createSalesOrder(orderData: {
    customer: string
    items: Array<{
      item_code: string
      qty: number
      rate: number
    }>
    totalAmount: number
    customerEmail?: string
    customerPhone?: string
  }): Promise<Record<string, unknown>> {
    const endpoint = `/api/resource/${frappeDocTypes.salesOrder}`

    const salesOrderItems = orderData.items.map(item => ({
      item_code: item.item_code,
      qty: item.qty,
      rate: item.rate,
    }))

    const body = {
      doctype: frappeDocTypes.salesOrder,
      customer: orderData.customer,
      items: salesOrderItems,
      total: orderData.totalAmount,
    }

    return this.request(endpoint, {
      method: 'POST',
      body,
    })
  }

  async getSalesOrders(
    filters?: Record<string, unknown>,
    pageSize: number = 100
  ): Promise<Record<string, unknown>[]> {
    const endpoint = `/api/resource/${frappeDocTypes.salesOrder}`
    const params: Record<string, string | number> = {
      limit_page_length: pageSize,
    }

    let url = endpoint
    if (filters && Object.keys(filters).length > 0) {
      url += '?'
      Object.entries(filters).forEach(([key, value], index) => {
        if (index > 0) url += '&'
        url += `filters=${encodeURIComponent(JSON.stringify([[key, '=', value]]))}`
      })
    }

    const response = await this.request(url, { params })
    return (response.data as Record<string, unknown>[]) || []
  }

  async getSalesOrder(orderName: string): Promise<Record<string, unknown>> {
    const endpoint = `/api/resource/${frappeDocTypes.salesOrder}/${orderName}`
    return this.request(endpoint)
  }

  // Payment Methods
  async createPaymentEntry(paymentData: {
    customer: string
    amount: number
    referenceNo: string
    orderName: string
  }): Promise<Record<string, unknown>> {
    const endpoint = `/api/resource/${frappeDocTypes.payment}`

    const body = {
      doctype: frappeDocTypes.payment,
      payment_type: 'Receive',
      party_type: 'Customer',
      party: paymentData.customer,
      amount: paymentData.amount,
      reference_no: paymentData.referenceNo,
      remarks: `Payment for order ${paymentData.orderName}`,
    }

    return this.request(endpoint, {
      method: 'POST',
      body,
    })
  }

  async getPayments(
    filters?: Record<string, unknown>,
    pageSize: number = 100
  ): Promise<Record<string, unknown>[]> {
    const endpoint = `/api/resource/${frappeDocTypes.payment}`
    const params: Record<string, string | number> = {
      limit_page_length: pageSize,
    }

    const response = await this.request(endpoint, { params })
    return (response.data as Record<string, unknown>[]) || []
  }

  // Generic method for custom API calls
  async callMethod(
    methodName: string,
    args?: Record<string, unknown>
  ): Promise<Record<string, unknown>> {
    const endpoint = `/api/method/${methodName}`
    return this.request(endpoint, {
      method: 'POST',
      body: args,
    })
  }
}

export const frappeService = new FrappeService()
