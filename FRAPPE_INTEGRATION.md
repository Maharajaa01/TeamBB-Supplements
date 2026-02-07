# Frappe ERPNext Integration Guide

This document explains how to connect Team BB Supplements with your Frappe/ERPNext backend.

## Overview

The application is designed to work seamlessly with both:
- **Mock Data** (default) - For development and testing without a backend
- **Frappe ERPNext Backend** - For production with real business data

## Quick Start

### 1. Using Mock Data (Default)

By default, the application uses mock data. No configuration needed!

```bash
# The app will work with mock products and orders
npm run dev
```

### 2. Connecting to Frappe ERPNext

#### Step 1: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
FRAPPE_ENABLED=true
FRAPPE_BASE_URL=http://your-frappe-instance:8000
FRAPPE_API_KEY=your_api_key
FRAPPE_API_SECRET=your_api_secret
```

#### Step 2: Generate Frappe API Credentials

1. Log in to your ERPNext instance
2. Go to **Setup > User > [Your User]**
3. Scroll to **API Access** section
4. Click **Generate Keys**
5. Copy the **API Key** and **API Secret**
6. Add them to your `.env.local` file

#### Step 3: Configure Item Groups in Frappe

Ensure your ERPNext instance has these Item Groups:
- Protein Supplements
- General Supplements
- Amino Acids
- Pre-Workout
- Vitamins & Minerals

Or modify the mapping in `/lib/frappe.config.ts`:

```typescript
export const categoryMapping: Record<string, string> = {
  'Protein': 'Your Item Group Name',
  'Supplements': 'Your Item Group Name',
  // ... other mappings
}
```

#### Step 4: Test the Connection

```bash
npm run dev
```

Visit `http://localhost:3000/shop` - products should now load from Frappe!

## Architecture

### API Integration Layer

The integration uses a service-based architecture:

```
┌─────────────────────────────────────┐
│     Next.js API Routes              │
│  (/api/products, /api/orders)       │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   FrappeService                      │
│  (/lib/services/frappeService.ts)   │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Frappe REST API                    │
│  (Your ERPNext Instance)             │
└──────────────────────────────────────┘
```

### Configuration Files

- **`/lib/frappe.config.ts`** - Frappe configuration and authentication setup
- **`/lib/services/frappeService.ts`** - Frappe API service class with all methods
- **`.env.example`** - Environment variables template

## API Methods Available

### Products

```typescript
// Get all products with optional filters
await frappeService.getProducts(filters?, fields?, pageSize)

// Get products by category
await frappeService.getProductsByCategory(category)

// Get single product
await frappeService.getProduct(itemName)

// Search products
await frappeService.searchProducts(searchQuery, fields?)
```

### Customers

```typescript
// Create customer
await frappeService.createCustomer(customerData)

// Get or create customer (by email)
await frappeService.getOrCreateCustomer(email, customerName)
```

### Orders (Sales Orders)

```typescript
// Create sales order
await frappeService.createSalesOrder(orderData)

// Get all sales orders
await frappeService.getSalesOrders(filters?, pageSize)

// Get single sales order
await frappeService.getSalesOrder(orderName)
```

### Payments

```typescript
// Create payment entry
await frappeService.createPaymentEntry(paymentData)

// Get all payments
await frappeService.getPayments(filters?, pageSize)
```

## Data Mapping

### Product Mapping

Frappe Item fields → Application fields:
```
name                 → id
item_name           → name
item_group          → category
description         → description
standard_rate       → price
image               → image
stock_qty           → stock
```

### Order Mapping

Frappe Sales Order fields → Application fields:
```
name                → id
customer_name       → customerName
contact_email       → email
contact_mobile      → phone
items               → items (array of order items)
rounded_total       → totalAmount
docstatus          → status (0=pending, 1=confirmed)
creation           → createdAt
```

## Authentication Methods

### Method 1: API Key & Secret (Recommended)

```env
FRAPPE_API_KEY=your_api_key
FRAPPE_API_SECRET=your_api_secret
FRAPPE_USE_TOKEN_AUTH=false
```

### Method 2: Username & Password

```env
FRAPPE_USERNAME=your_username
FRAPPE_PASSWORD=your_password
FRAPPE_USE_TOKEN_AUTH=false
```

### Method 3: Bearer Token

```env
FRAPPE_USE_TOKEN_AUTH=true
FRAPPE_AUTH_TOKEN=your_bearer_token
```

## Error Handling

The application includes fallback mechanisms:

1. **Frappe Unavailable** - Automatically falls back to mock data
2. **API Errors** - Logs error and retries with mock data
3. **Network Issues** - Graceful error messages to users

Example:
```typescript
if (isUsingFrappe()) {
  try {
    products = await frappeService.getProducts()
  } catch (error) {
    // Automatically uses mock data
    products = mockProducts
  }
}
```

## Troubleshooting

### Connection Issues

1. **Verify Frappe URL**: `curl http://your-frappe-instance:8000/api/resource/Item`
2. **Check API Credentials**: Regenerate in ERPNext Setup > User
3. **CORS Issues**: Ensure Frappe CORS settings allow your domain

### Authentication Errors

1. **401 Unauthorized** - Invalid API key/secret
2. **403 Forbidden** - User doesn't have permission
3. **Check User Permissions**: Go to ERPNext Setup > User > Permissions

### Data Not Showing

1. **Products Missing** - Create Items in ERPNext: Selling > Item
2. **Wrong Category** - Ensure Item Group matches `categoryMapping`
3. **Check Filters** - Verify your filter conditions in Frappe

## Custom Frappe Methods

You can call custom Frappe methods:

```typescript
await frappeService.callMethod('frappe.client.get_list', {
  doctype: 'Item',
  filters: { item_group: 'Protein Supplements' },
  fields: ['name', 'item_name', 'standard_rate']
})
```

## Production Considerations

### Security

- Use API Key & Secret for authentication
- Never commit `.env.local` to version control
- Rotate API keys regularly
- Use HTTPS for all Frappe communication

### Performance

- Implement caching for product data
- Use pagination for large datasets
- Consider read replicas for Frappe

### Monitoring

- Log all API calls
- Monitor error rates
- Set up alerts for Frappe connectivity issues

## Next Steps

1. Generate Frappe API credentials
2. Create test data in ERPNext
3. Update `.env.local` with your Frappe instance details
4. Test product loading and order creation
5. Deploy to production

## Support

For issues or questions:
1. Check Frappe REST API documentation: https://frappeframework.com/docs/user/en/api/rest
2. Review ERPNext setup documentation: https://erpnext.com
3. Check application logs for detailed error messages
