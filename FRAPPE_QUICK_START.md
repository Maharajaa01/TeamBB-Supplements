# Frappe Integration - Quick Start Guide

## 5-Minute Setup

### Step 1: Get Your Frappe Credentials (2 minutes)

1. Open your ERPNext instance
2. Go to: **Setup → User → [Your User Name]**
3. Scroll to **API Access** section
4. Click **Generate Keys**
5. Copy **API Key** and **API Secret**

### Step 2: Configure Environment Variables (1 minute)

Create `.env.local` in your project root:

```env
FRAPPE_ENABLED=true
FRAPPE_BASE_URL=http://your-frappe-url:8000
FRAPPE_API_KEY=your_api_key_here
FRAPPE_API_SECRET=your_api_secret_here
```

### Step 3: Create Test Data in Frappe (2 minutes)

1. Create **Item Groups** (Selling → Item Group):
   - Protein Supplements
   - General Supplements
   - Amino Acids
   - Pre-Workout
   - Vitamins & Minerals

2. Create **Items** (Selling → Item):
   - Name: Item Code
   - Item Name: Display Name
   - Item Group: (choose one above)
   - Standard Selling Rate: Price

### Step 4: Run & Test

```bash
npm run dev
# Visit http://localhost:3000/shop
# Products should load from Frappe!
```

## Common Tasks

### Load Products from Frappe

```typescript
// Already automatic! Just set FRAPPE_ENABLED=true
// Products will load from Frappe instead of mock data
```

### Create Order in Frappe

```typescript
// Already automatic! Orders go to Frappe when backend is enabled
// Check Orders in Frappe: Selling → Sales Order
```

### Query Products

```typescript
import { frappeService } from '@/lib/services/frappeService'

// Get all products
const products = await frappeService.getProducts()

// Get by category
const proteinProducts = await frappeService.getProductsByCategory('Protein Supplements')

// Search
const results = await frappeService.searchProducts('whey')

// Get single product
const product = await frappeService.getProduct('WHEY-PROTEIN-001')
```

### Custom Item Group Names

If your item groups have different names, edit `/lib/frappe.config.ts`:

```typescript
export const categoryMapping: Record<string, string> = {
  'Protein': 'Your Item Group Name',  // Change this
  'Supplements': 'Your Item Group Name',
  // ...
}
```

## Troubleshooting

### Products Not Loading?

1. Check Frappe is running: `curl http://your-frappe-url:8000`
2. Check credentials: Verify API Key/Secret in ERPNext
3. Check items exist: Go to Selling → Item and create some
4. Check logs: `npm run dev` will show errors

### Orders Not Creating?

1. Items must exist in Frappe
2. Item codes in cart must match Frappe Item codes
3. Check error logs for details

### Authentication Error?

```bash
# Test your credentials
curl -u your_api_key:your_api_secret \
  http://your-frappe-url:8000/api/resource/Item?limit_page_length=1
```

## File Structure

```
lib/
├── frappe.config.ts           # Configuration
├── services/
│   └── frappeService.ts       # API Service
└── utils/
    └── frappeUtils.ts         # Helper functions

app/api/
├── products/
│   ├── route.ts               # GET /api/products
│   └── [id]/route.ts          # GET /api/products/[id]
└── orders/
    └── route.ts               # POST /api/orders

.env.example                   # Configuration template
FRAPPE_INTEGRATION.md          # Full documentation
```

## Environment Variables Reference

| Variable | Required | Example | Description |
|----------|----------|---------|-------------|
| FRAPPE_ENABLED | Yes | `true` | Enable Frappe backend |
| FRAPPE_BASE_URL | Yes | `http://localhost:8000` | Frappe instance URL |
| FRAPPE_API_KEY | Yes* | `your_key` | API Key (*or username) |
| FRAPPE_API_SECRET | Yes* | `your_secret` | API Secret (*or password) |
| FRAPPE_USERNAME | No* | `user@example.com` | Username (*or API key) |
| FRAPPE_PASSWORD | No* | `password` | Password (*or API secret) |

## API Response Examples

### Get Products
```bash
GET /api/products
GET /api/products?category=Protein
GET /api/products?search=whey
```

### Create Order
```bash
POST /api/orders
{
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "+91-9999999999",
  "items": [
    {
      "id": "WHEY-001",
      "name": "Whey Protein",
      "price": 1500,
      "quantity": 2
    }
  ],
  "totalAmount": 3000
}
```

## Switching Between Mock & Frappe

### Use Mock Data
```env
FRAPPE_ENABLED=false
```

### Use Frappe
```env
FRAPPE_ENABLED=true
FRAPPE_BASE_URL=http://your-frappe-url:8000
FRAPPE_API_KEY=your_key
FRAPPE_API_SECRET=your_secret
```

**That's it!** The app automatically switches between mock and Frappe data based on `FRAPPE_ENABLED`.

## Need Help?

1. Check `/FRAPPE_INTEGRATION.md` for detailed docs
2. Review Frappe API: https://frappeframework.com/docs/user/en/api/rest
3. Check console logs: `npm run dev` shows API calls

## Next Steps

- [ ] Create Item Groups in Frappe
- [ ] Create Sample Items with prices
- [ ] Generate API Key/Secret
- [ ] Set environment variables
- [ ] Test loading products
- [ ] Test creating orders
- [ ] Deploy to production
