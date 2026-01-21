/**
 * FARMER-FRIENDLY LOGIN & SIGNUP UI
 * Climate-Aware Crop Stress Monitoring System
 * 
 * ============================================
 * IMPLEMENTATION GUIDE
 * ============================================
 */

// ==================== CREATED FILES ====================
// 
// 1. Login Page
//    Location: src/pages/Login.jsx
//    Size: ~270 lines
//    Purpose: Phone number + OTP login flow
//    Features:
//      - Step 1: Enter phone number
//      - Step 2: Enter OTP verification code
//      - Mobile-first responsive design
//      - Clear error messages
//      - Success feedback messages
//    TODO Items:
//      - Firebase send OTP implementation
//      - Firebase OTP verification
//      - Navigation to dashboard
//
// 2. Signup Page
//    Location: src/pages/Signup.jsx
//    Size: ~230 lines
//    Purpose: User registration with phone number
//    Features:
//      - Step 1: Phone + optional name
//      - Step 2: OTP verification
//      - Form validation
//      - Error handling
//      - Link to login page
//    TODO Items:
//      - Firebase signup implementation
//      - User profile creation
//      - Navigation after signup
//
// 3. FormInput Component
//    Location: src/components/Common/FormInput.jsx
//    Size: ~40 lines
//    Purpose: Reusable input field
//    Features:
//      - Large, accessible design
//      - Icons/emojis support
//      - Error display
//      - Required field indicator
//    Accepts Props:
//      - label (string): Field label
//      - name (string): Input name
//      - type (string): Input type
//      - value (string): Input value
//      - onChange (function): Change handler
//      - placeholder (string): Placeholder text
//      - error (string): Error message
//      - required (boolean): Required indicator
//      - icon (string): Emoji/icon to display
//
// 4. FormButton Component
//    Location: src/components/Common/FormButton.jsx
//    Size: ~35 lines
//    Purpose: Reusable button component
//    Features:
//      - Large, easy-to-tap button
//      - Loading state
//      - Disabled state
//      - Icon support
//      - Full-width option
//    Accepts Props:
//      - label (string): Button text
//      - onClick (function): Click handler
//      - loading (boolean): Loading state
//      - disabled (boolean): Disabled state
//      - type (string): Button type
//      - variant (string): 'primary' or 'secondary'
//      - fullWidth (boolean): Full width button
//      - icon (string): Emoji/icon
//
// 5. Authentication Styles
//    Location: src/styles/auth.css
//    Size: ~400 lines
//    Purpose: Farmer-friendly styling
//    Features:
//      - High contrast colors
//      - Large, readable fonts
//      - Mobile-first responsive design
//      - Accessibility-focused
//      - Smooth transitions
//
// 6. Updated App.jsx
//    Modified: src/App.jsx
//    Changes: Added Signup route

// ==================== DESIGN PRINCIPLES ====================
//
// 1. MOBILE-FIRST
//    - Single column layout
//    - Large touch targets (minimum 44px)
//    - Full-width buttons and inputs
//    - Vertical scrolling
//
// 2. HIGH CONTRAST
//    - Primary Green: #27ae60 (text, buttons, borders)
//    - White: #ffffff (background)
//    - Black: #1a1a1a (primary text)
//    - Error Red: #e74c3c (error messages)
//    - Light Green: #d5f4e6 (backgrounds, borders)
//
// 3. READABLE TEXT
//    - Body text: 16px minimum
//    - Labels: 16px
//    - Buttons: 18px
//    - Headings: 24-40px
//    - Line height: 1.5 for paragraphs
//
// 4. CLEAR FEEDBACK
//    - Success messages: Green background
//    - Error messages: Red background
//    - Loading state: "Please wait..." button text
//    - Field validation: Red border + error text
//
// 5. SIMPLE LANGUAGE
//    - No technical jargon
//    - Short sentences
//    - Action-oriented labels
//    - Emoji indicators for quick recognition

// ==================== COLOR SYSTEM ====================
// 
// Primary: #27ae60 (Farm Green)
//   - Buttons
//   - Links
//   - Active states
//   - Borders
// 
// Secondary Background: #d5f4e6 (Light Green)
//   - Card borders
//   - Success messages
//   - Help text background
//   - Gradient background
// 
// Text Primary: #1a1a1a (Black)
//   - Main text
//   - Labels
//   - Headings
// 
// Text Secondary: #555555 (Gray)
//   - Help text
//   - Secondary information
// 
// Error: #e74c3c (Red)
//   - Error messages
//   - Required indicators
//   - Error borders
// 
// Background: #ffffff (White)
//   - Card background
//   - Input background
// 
// Border: #bdc3c7 (Light Gray)
//   - Input borders
//   - Default state

// ==================== COMPONENT USAGE ====================
//
// FormInput Component:
// 
//   <FormInput
//     label="Phone Number"
//     name="phone"
//     type="tel"
//     value={phone}
//     onChange={handlePhoneChange}
//     placeholder="10-digit number"
//     error={errors.phone}
//     required={true}
//     icon="📱"
//   />
//
// FormButton Component:
// 
//   <FormButton
//     label="Send OTP"
//     loading={loading}
//     type="submit"
//     icon="➜"
//   />

// ==================== VALIDATION ====================
//
// Phone Number:
//   - Required field
//   - Minimum 10 digits
//   - Accepts various formats: 9876543210, 98-7654-3210, +91 98765 43210
//   - Error: "Please enter a valid phone number (10 digits)"
//
// OTP:
//   - Required field
//   - Exactly 6 digits
//   - Error: "OTP must be 6 digits"
//
// Name (Signup):
//   - Optional field
//   - No validation
//
// API Errors:
//   - Display in red message box at top
//   - Clear error messages to user
//   - Example: "Failed to send OTP", "Invalid OTP"

// ==================== FLOW DIAGRAMS ====================
//
// LOGIN FLOW:
// 
//   Start
//     ↓
//   Enter Phone Number
//     ↓
//   Validate Phone
//     ├─ Invalid → Show Error
//     └─ Valid → Send OTP
//           ↓
//        Show Success Message
//           ↓
//        Move to Step 2
//           ↓
//        Enter OTP
//           ↓
//        Validate OTP
//           ├─ Invalid → Show Error
//           └─ Valid → Verify with Firebase
//                 ↓
//              Navigate to Dashboard
//
// SIGNUP FLOW:
// 
//   Start
//     ↓
//   Enter Phone + Name (Optional)
//     ↓
//   Validate Phone
//     ├─ Invalid → Show Error
//     └─ Valid → Send OTP
//           ↓
//        Show Success Message
//           ↓
//        Move to Step 2
//           ↓
//        Enter OTP
//           ↓
//        Validate OTP
//           ├─ Invalid → Show Error
//           └─ Valid → Create User in Firebase
//                 ↓
//              Save User Data
//                 ↓
//              Navigate to Dashboard

// ==================== FIREBASE INTEGRATION TODO ====================
//
// In Login.jsx - handleSendOTP():
//   1. Use Firebase getAuth()
//   2. Use signInWithPhoneNumber()
//   3. Store confirmation result
//   4. Show OTP screen
//
// In Login.jsx - handleVerifyOTP():
//   1. Get confirmation result from state
//   2. Call confirm(otp)
//   3. Save auth token to localStorage
//   4. Navigate to /dashboard
//
// In Signup.jsx - handleSendOTP():
//   1. Use Firebase getAuth()
//   2. Use signInWithPhoneNumber()
//   3. Store confirmation result
//   4. Show OTP screen
//
// In Signup.jsx - handleVerifyOTP():
//   1. Get confirmation result
//   2. Call confirm(otp)
//   3. Create user profile in Firestore
//   4. Save user data (name, phone)
//   5. Navigate to /dashboard

// ==================== RESPONSIVE BREAKPOINTS ====================
//
// Mobile (320px - 767px):
//   - All elements full-width
//   - Padding: 16px
//   - Font sizes: 16px - 36px
//   - Button height: 48px+
//   - Input height: 48px+
//   - Auth card padding: 32px 24px
//
// Tablet (768px - 1023px):
//   - Auth card padding: 40px 32px
//   - Font sizes increase slightly
//   - Max-width: 420px
//   - More breathing room
//
// Desktop (1024px+):
//   - Max-width: 480px
//   - More generous padding
//   - Centered layout

// ==================== ACCESSIBILITY FEATURES ====================
//
// 1. Semantic HTML
//    - <form> for forms
//    - <label> for inputs
//    - <button> for buttons
//    - Proper heading hierarchy
//
// 2. ARIA Labels
//    - Input id matches label for
//    - Error text linked to inputs
//    - Button purpose clear
//
// 3. Keyboard Navigation
//    - Tab order logical
//    - Enter to submit
//    - Focus visible
//
// 4. Color Contrast
//    - WCAG AA compliant
//    - Text: 4.5:1 ratio minimum
//    - UI components: 3:1 ratio minimum
//
// 5. Touch Friendly
//    - Minimum 44px tap targets
//    - Adequate spacing between elements
//    - Large font sizes

// ==================== NEXT STEPS ====================
//
// 1. Add Firebase Phone Authentication:
//    - Install firebase package
//    - Import auth functions
//    - Implement signInWithPhoneNumber
//    - Implement verifyOTP
//
// 2. Add Error Handling:
//    - Network error handling
//    - OTP expiration
//    - Rate limiting
//    - User-friendly error messages
//
// 3. Enhance UX:
//    - Resend OTP button with cooldown
//    - Phone number formatting
//    - Loading spinners
//    - Success animations
//
// 4. Add Tests:
//    - Form validation tests
//    - Component rendering tests
//    - Integration tests with Firebase
//
// 5. Monitor & Analytics:
//    - Track signup/login failures
//    - Monitor error rates
//    - User feedback collection

// ==================== FILE SIZES ====================
//
// Login.jsx           ~270 lines
// Signup.jsx          ~230 lines
// FormInput.jsx       ~40 lines
// FormButton.jsx      ~35 lines
// auth.css            ~400 lines
// 
// Total: ~975 lines

// ==================== TESTING CHECKLIST ====================
//
// [ ] Phone number validation (valid formats)
// [ ] Phone number validation (invalid formats)
// [ ] OTP validation (6 digits)
// [ ] OTP validation (non-numeric)
// [ ] Error messages display correctly
// [ ] Success messages display correctly
// [ ] Loading state works
// [ ] Navigation between steps
// [ ] Navigation to login from signup
// [ ] Navigation to signup from login
// [ ] Mobile responsiveness
// [ ] Tablet responsiveness
// [ ] Desktop responsiveness
// [ ] Keyboard navigation
// [ ] Touch friendly buttons
// [ ] Error clearing on input change
// [ ] Form reset on logout
// [ ] Offline handling (future)
// [ ] Firebase integration (when ready)
