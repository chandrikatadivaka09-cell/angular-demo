# Angular E-Commerce Application - Project Requirements

## 📋 Overview
A mini e-commerce application built with Angular featuring product browsing, user authentication, cart management, and profile management.

---

## 1️⃣ Product Page

### 1.1 Product Display
- **Image Slider Component**
  - Display multiple product images
  - Navigation controls (prev/next)
  - Thumbnail previews
  
- **Product Information Display**
  - Product Image (primary)
  - Product Name
  - Product Subtitle / Short Description

### 1.2 Search Functionality
- **Search Input Field**
  - Real-time product filtering by name
  - **Custom Angular Pipe** implementation for search
  - Case-insensitive matching

### 1.3 Filter Functionality
- **Filter Icon & Modal/Popup**
  - Trigger filter modal on icon click
  
- **Filter Options**
  - **Price Range**: Min and Max price sliders/inputs
  - **Category Checkboxes**:
    - Men
    - Women
    - Kids
  
- **Dynamic Product List Update**
  - Products update when filters are applied
  - Support multiple filter combinations

---

## 2️⃣ Product List / Details Page

### 2.1 Product Details Display
- Product Name
- Product Title / Description
- Product Price
- Product Image

### 2.2 Product Size Selection
- **Available Sizes**: S, M, L, XL
- **Unavailable Sizes**:
  - Disable the size button
  - Display cross (❌) mark on disabled size
- **Size Selection State**:
  - Highlight selected size
  - Only one size selectable at a time

### 2.3 Quantity Management (Parent-Child Communication)
- **Child Component (Quantity Component)**
  - Increment (+) button
  - Decrement (−) button
  - Display current quantity
  
- **Parent Component**
  - Manage product quantity state
  - Receive @Output events from child component
  - Track selected size + quantity

### 2.4 Header Cart Count
- **Dynamic Cart Badge**
  - Update cart count in real-time
  - Display total items in cart
  - Update on add/update product quantity

---

## 3️⃣ Login & Signup Module

### 3.1 Login Form
- **Form Fields**:
  - Email
  - Password

- **Validations**:
  - Email: Valid email format (RFC 5322)
  - Password: Required with rules:
    - Minimum 6 characters
    - At least 1 uppercase letter (A-Z)
    - At least 1 lowercase letter (a-z)
    - At least 1 special character (!@#$%^&*)
  
- **Error Messages**:
  - Display validation errors clearly
  - Show messages below respective fields

### 3.2 Signup Form
- **Form Fields**:
  - Name
  - Email ID
  - Phone Number
  - Gender (Radio buttons: Male / Female)
  - Interests (Multiple checkboxes)

- **Validations**:
  - All fields are mandatory
  - Email: Valid format
  - Phone Number: Length validation (10 digits)
  
- **Error Display**:
  - Show validation errors in popup/modal
  - Prevent form submission on validation failure

---

## 4️⃣ My Cart Page

### 4.1 Cart Display
- **Product Information**:
  - Product Name
  - Product Image (thumbnail)
  - Quantity
  - Unit Price
  - Total Price (Quantity × Price)

### 4.2 Cart Management
- **Quantity Updates**:
  - Increment/Decrement buttons per product
  - Remove product from cart
  
- **Cart Summary**:
  - Subtotal
  - Taxes (if applicable)
  - Total Price
  - Proceed to Checkout button (optional)

---

## 5️⃣ My Profile Page

### 5.1 Profile Update
- **Editable Fields**:
  - Name
  - Phone Number
  - Gender
  - Interests
  
- **Read-Only Fields**:
  - Email ID (display only, no editing)

- **Save Changes**:
  - Save button to update profile
  - Confirmation message on success

### 5.2 Data Masking
- **Password Field**:
  - Display fully masked: `******`
  - Not editable on profile page
  
- **Email ID**:
  - Mask username (show first and last 2 characters)
  - Show full domain
  - Example: `ra****sh@gmail.com`
  
- **Mobile Number**:
  - Mask all but last 4 digits
  - Example: `******7890`

---

## 6️⃣ Logout Functionality

- **Logout Action**:
  - Clear user session/authentication token
  - Redirect to Product Page
  - Clear cart data (if needed)

---

## 🏗️ Technical Stack
- **Framework**: Angular 18
- **Language**: TypeScript
- **Routing**: Angular Router
- **HTTP Client**: HttpClient for API calls
- **Forms**: Reactive Forms / Template Forms
- **Testing**: Karma/Jasmine
- **State Management**: Services with RxJS (optional)

---

## 📁 Expected Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── product-page/
│   │   │   ├── product-page.component.ts
│   │   │   ├── product-page.component.html
│   │   │   └── product-page.component.css
│   │   ├── product-list/
│   │   │   ├── product-list.component.ts
│   │   │   ├── product-list.component.html
│   │   │   └── product-list.component.css
│   │   ├── quantity/
│   │   │   ├── quantity.component.ts
│   │   │   ├── quantity.component.html
│   │   │   └── quantity.component.css
│   │   ├── login/
│   │   │   ├── login.component.ts
│   │   │   ├── login.component.html
│   │   │   └── login.component.css
│   │   ├── signup/
│   │   │   ├── signup.component.ts
│   │   │   ├── signup.component.html
│   │   │   └── signup.component.css
│   │   ├── cart/
│   │   │   ├── cart.component.ts
│   │   │   ├── cart.component.html
│   │   │   └── cart.component.css
│   │   ├── profile/
│   │   │   ├── profile.component.ts
│   │   │   ├── profile.component.html
│   │   │   └── profile.component.css
│   │   ├── header/
│   │   │   ├── header.component.ts
│   │   │   ├── header.component.html
│   │   │   └── header.component.css
│   │   └── filter-modal/
│   │       ├── filter-modal.component.ts
│   │       ├── filter-modal.component.html
│   │       └── filter-modal.component.css
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── auth.service.ts
│   │   ├── cart.service.ts
│   │   └── user.service.ts
│   ├── pipes/
│   │   └── search.pipe.ts
│   ├── models/
│   │   ├── product.model.ts
│   │   ├── user.model.ts
│   │   └── cart-item.model.ts
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.css
│   ├── app.routes.ts
│   └── app.config.ts
├── assets/
│   ├── images/
│   └── icons/
├── styles/
│   └── globals.css
└── main.ts
```

---

## 🎯 Key Features Checklist

- [ ] Product listing with image slider
- [ ] Search functionality with custom pipe
- [ ] Filter modal with price range and categories
- [ ] Product details page with size selection
- [ ] Quantity component (parent-child communication)
- [ ] Dynamic header cart count
- [ ] Login form with validation
- [ ] Signup form with validation
- [ ] My Cart page with product management
- [ ] My Profile page with editable fields
- [ ] Data masking for sensitive information
- [ ] Logout functionality with redirect
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Error handling and user feedback

---

## 🚀 Development Workflow

1. **Phase 1**: Setup routing and core components
2. **Phase 2**: Build product page with search and filter
3. **Phase 3**: Implement authentication (login/signup)
4. **Phase 4**: Develop cart and checkout flow
5. **Phase 5**: Create profile management
6. **Phase 6**: Testing and optimization

---

## 📝 Notes

- All forms should implement proper validation
- Real-time updates for cart count in header
- Ensure data persistence (localStorage/session storage)
- Implement proper error handling and user feedback
- Follow Angular best practices for code structure
- Use TypeScript for type safety
