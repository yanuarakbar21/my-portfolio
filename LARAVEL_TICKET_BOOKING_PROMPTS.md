# 🎫 Prompt untuk Laravel Ticket Booking System

## ⚠️ PENTING: Cara Menggunakan Prompt Ini

**JANGAN** copy-paste langsung ke PowerShell!
**HARUS** ketik dalam OpenClaude (setelah prompt `>` muncul)

---

## ✅ STEP-BY-STEP PROMPTS

### STEP 1: Planning (Klik di OpenClaude)
```
@Plan I want to build a ticket booking system using Laravel

Requirements:
- User authentication (login, register, profile)
- Admin panel for managing destinations
- Booking system with status tracking
- Payment integration (Midtrans or PayPal)
- Email notifications
- Review and rating system
- Promo code functionality
- User and admin dashboards

Tech Stack: Laravel 11, MySQL, Blade templates, Tailwind CSS, Alpine.js

Show me:
1. Project folder structure
2. Database schema (models and relationships)
3. List of controllers needed
4. Views/pages needed
5. Setup commands
```

**Copy point yang di atas, paste ke OpenClaude setelah `>`**

---

### STEP 2: Database Setup
```
@Code Generate Laravel database migrations untuk:

Tables:
- users (id, name, email, password, phone, address, created_at)
- destinations (id, name, description, image, city, price, capacity, created_at)
- trips (id, destination_id, departure_date, return_date, available_seats, price, created_at)
- bookings (id, user_id, trip_id, booking_date, status, total_price, created_at)
- payments (id, booking_id, amount, method, status, transaction_id, created_at)
- reviews (id, user_id, destination_id, rating, comment, created_at)

Include:
- Foreign keys
- Timestamps
- Appropriate data types
- Soft deletes jika perlu

Show: Migration files code ready to copy-paste
```

---

### STEP 3: Models dengan Relationships
```
@Code Create Laravel models untuk:

1. User model
   - Has many bookings
   - Has many reviews

2. Destination model
   - Has many trips
   - Has many reviews

3. Trip model
   - Belongs to destination
   - Has many bookings

4. Booking model
   - Belongs to user
   - Belongs to trip
   - Has one payment

5. Payment model
   - Belongs to booking

Include:
- Model relationships
- Casts untuk fields
- Fillable/guarded properties
- Custom methods jika perlu

Show: Model files with complete code
```

---

### STEP 4: Controllers - Booking
```
@Code Create BookingController dengan methods:

1. index() - List all bookings untuk user
2. create() - Show booking form
3. store() - Create new booking
   - Validate input
   - Check seat availability
   - Create booking record
   - Return success/error

4. show() - Show booking details
5. edit() - Edit booking
6. update() - Update booking
7. cancel() - Cancel booking dengan refund logic
8. invoice() - Generate PDF invoice

Include:
- Form validation rules
- Authorization checks
- Error handling
- Status management

Show: Complete controller code
```

---

### STEP 5: Controllers - Admin
```
@Code Create AdminController untuk manage:

1. Destinations
   - index() - List destinations
   - create() - Create destination form
   - store() - Save destination
   - edit() - Edit destination
   - update() - Update destination
   - destroy() - Delete destination

2. Trips
   - index() - List trips
   - create() - Create trip
   - store() - Save trip
   - edit() - Edit trip
   - update() - Update trip

3. Dashboard
   - Show statistics (total bookings, revenue, users)
   - Show recent bookings
   - Show analytics

Include:
- Admin middleware protection
- Validation
- Image upload handling

Show: Controller code
```

---

### STEP 6: Authentication
```
@Code Setup authentication untuk Laravel:

1. User login controller
2. User register controller
3. User profile controller
4. Admin middleware

Include:
- Login form validation
- Register form validation
- Password hashing
- Session management
- Redirect logic

Use: Laravel Breeze atau built-in auth

Show: Authentication files dan routes
```

---

### STEP 7: Frontend - Blade Templates
```
@Code Create Blade templates untuk:

1. auth/login.blade.php
2. auth/register.blade.php
3. bookings/index.blade.php - List bookings
4. bookings/show.blade.php - Booking details
5. bookings/create.blade.php - Booking form dengan:
   - Trip selection
   - Date picker
   - Passenger info
   - Total price calculation
   
6. dashboard/user.blade.php - User dashboard
7. dashboard/admin.blade.php - Admin dashboard
8. admin/destinations.blade.php - Destination management
9. admin/trips.blade.php - Trip management
10. payment/checkout.blade.php - Payment page

Include:
- Responsive design (mobile-first)
- Tailwind CSS classes
- Alpine.js untuk interactivity
- Form validation messages
- Success/error alerts

Show: All Blade template files
```

---

### STEP 8: Routes
```
@Code Generate routes untuk:

Web Routes:
- GET / - Home page
- GET /login, POST /login - User login
- GET /register, POST /register - User registration
- GET /bookings - List bookings
- GET /bookings/create, POST /bookings - Create booking
- GET /bookings/{id}, PUT /bookings/{id} - Show/Update booking
- DELETE /bookings/{id} - Cancel booking
- GET /dashboard - User dashboard
- GET /profile - User profile
- POST /logout - Logout

Admin Routes:
- GET /admin/dashboard - Admin dashboard
- GET /admin/destinations, CRUD - Manage destinations
- GET /admin/trips, CRUD - Manage trips
- GET /admin/bookings - View all bookings
- GET /admin/payments - View payments

API Routes (optional):
- GET /api/trips - Get available trips
- GET /api/trips/{id} - Trip details
- POST /api/bookings - Create booking

Include:
- Middleware auth/admin
- Route groups

Show: routes/web.php dan routes/api.php
```

---

### STEP 9: Payment Integration
```
@Code Integrate Midtrans payment gateway:

1. PaymentController
   - checkout() - Show checkout page
   - processPayment() - Process payment to Midtrans
   - webhook() - Handle Midtrans webhook
   - updateBookingStatus() - Update booking status after payment

2. PaymentService class
   - Create snap token
   - Verify payment
   - Handle payment response

3. Configuration
   - Setup Midtrans credentials
   - Environment variables

Include:
- Error handling
- Transaction logging
- Invoice generation after successful payment
- Email notification

Show: Payment files dan configuration
```

---

### STEP 10: Optimization & Deployment
```
@Refactor Optimize Laravel project:

1. Database optimization
   - Add indexes
   - Eager loading (with relationships)
   - Query optimization

2. Performance
   - Cache configuration
   - Session optimization
   - Asset minification

3. Security
   - CSRF tokens
   - SQL injection prevention
   - XSS protection
   - Rate limiting

4. Error handling
   - Custom error pages
   - Logging
   - Exception handling

5. Testing
   - Create seeder for test data
   - Setup test database

Show: Optimization recommendations dan kode yang dibutuhkan
```

---

### STEP 11: Setup & Installation
```
@Code Show me complete setup instructions:

1. Create Laravel project
2. Install dependencies
3. Configure .env file
4. Setup database
5. Run migrations
6. Seed test data
7. Setup authentication
8. Install payment gateway
9. Run tests
10. Start development server

Include: All artisan commands dan step-by-step instructions
```

---

## 🚀 CARA MENGGUNAKAN FILE INI

1. **Copy satu prompt** dari section di atas
2. **Paste di OpenClaude** (setelah `>` prompt)
3. **Press Enter**
4. **Tunggu agent respond**
5. **Copy response** dan simpan dalam file
6. **Lanjut ke step berikutnya**

---

## ⏱️ WAKTU ESTIMATE

| Step | Waktu | Output |
|------|-------|--------|
| 1. Planning | 5 min | Architecture |
| 2. Database | 10 min | Migrations |
| 3. Models | 10 min | Model files |
| 4. Booking Controller | 15 min | Controller |
| 5. Admin Controller | 15 min | Controller |
| 6. Authentication | 10 min | Auth files |
| 7. Blade Templates | 20 min | View files |
| 8. Routes | 10 min | Route files |
| 9. Payment Integration | 15 min | Payment files |
| 10. Optimization | 10 min | Optimized code |
| 11. Setup | 10 min | Instructions |
| **TOTAL** | **130 min** | **Complete system** |

---

## 💡 TIPS

- Gunakan `/select-agent Code` untuk konsistensi
- Catat semua responses agent
- Test each step sebelum lanjut ke step berikutnya
- Jika ada error, ask agent untuk perbaikan
- Simpan semua generated code ke dalam project folder

---

**Siap menggunakan prompt ini? Start dari STEP 1!** 🚀
