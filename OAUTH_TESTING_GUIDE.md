# OAuth Testing Guide

## Manual Testing Steps

### 1. Pre-Testing Checklist

Before testing, ensure you have:
- ✅ Google Client ID configured in `.env` file
- ✅ Development server running on `localhost:5174`
- ✅ Admin emails configured in `.env` file
- ✅ Google Cloud Console OAuth settings configured

### 2. Basic OAuth Flow Test

1. **Navigate to the application**
   ```
   http://localhost:5174
   ```

2. **Check initial state**
   - Should show the FAQ page (public access)
   - Look for any console errors in browser DevTools (F12)

3. **Test login flow**
   - Navigate to `/login` or click login button
   - Should see "Sign in with Google" button
   - Click the button to trigger OAuth flow

4. **Expected OAuth behavior**
   - Google OAuth popup should appear
   - User can sign in with Google account
   - Popup should close after successful authentication
   - User should be redirected to appropriate page

### 3. Console Debugging

Open browser DevTools (F12) and check for these potential errors:

#### Common OAuth Errors:

1. **"Google OAuth not loaded"**
   - Check if Google script is loaded: `window.google`
   - Verify script tag in index.html

2. **"redirect_uri_mismatch"**
   - Google Cloud Console authorized origins don't match current domain
   - Add `http://localhost:5174` to authorized origins

3. **"invalid_client"**
   - Client ID is incorrect or not configured
   - Check `.env` file configuration

4. **"popup_blocked"**
   - Browser is blocking OAuth popup
   - Disable popup blocker for localhost

### 4. Network Tab Analysis

In DevTools Network tab, look for:
- Google OAuth requests
- User info API calls to `googleapis.com`
- Any failed requests (red entries)

### 5. Admin Role Testing

1. **Test with admin email**
   - Sign in with email listed in `VITE_ADMIN_EMAILS`
   - Should have access to `/admin` route
   - Should see admin dashboard

2. **Test with non-admin email**
   - Sign in with email NOT in admin list
   - Should be denied access to `/admin`
   - Should see "Access Denied" message

### 6. Persistence Testing

1. **Test session persistence**
   - Sign in successfully
   - Refresh the page
   - Should remain logged in

2. **Test logout**
   - Click logout button
   - Should clear user data
   - Should redirect to appropriate page

## Debugging Commands

Run these in browser console to debug:

```javascript
// Check if Google OAuth is loaded
console.log('Google loaded:', !!window.google);

// Check environment variables
console.log('Client ID:', import.meta.env.VITE_GOOGLE_CLIENT_ID);
console.log('Admin emails:', import.meta.env.VITE_ADMIN_EMAILS);

// Check stored user data
console.log('Stored user:', localStorage.getItem('faq_user'));
console.log('Stored token:', localStorage.getItem('faq_access_token'));

// Clear stored data (for testing)
localStorage.removeItem('faq_user');
localStorage.removeItem('faq_access_token');
```

## Common Issues and Fixes

### Issue 1: Google Script Not Loading
**Symptoms:** `window.google` is undefined
**Fix:** Check network connectivity, verify script URL

### Issue 2: OAuth Popup Blocked
**Symptoms:** No popup appears, console shows popup blocked error
**Fix:** Allow popups for localhost in browser settings

### Issue 3: Client ID Mismatch
**Symptoms:** "invalid_client" error
**Fix:** Verify Client ID in `.env` matches Google Cloud Console

### Issue 4: Domain Not Authorized
**Symptoms:** "redirect_uri_mismatch" error
**Fix:** Add `http://localhost:5174` to Google Cloud Console authorized origins

### Issue 5: Admin Access Denied
**Symptoms:** User can login but can't access admin features
**Fix:** Check email is correctly listed in `VITE_ADMIN_EMAILS`

## Environment Variables Check

Ensure your `.env` file contains:

```env
VITE_GOOGLE_CLIENT_ID=your_actual_client_id.apps.googleusercontent.com
VITE_ADMIN_EMAILS=admin@example.com,another@example.com
```

## Google Cloud Console Settings

Verify these settings in Google Cloud Console:

1. **Authorized JavaScript origins:**
   - `http://localhost:5174`
   - Your production domain (if applicable)

2. **Authorized redirect URIs:**
   - `http://localhost:5174`
   - Your production domain (if applicable)

3. **APIs enabled:**
   - Google+ API or Google Identity API

## Testing Results Template

Use this template to document your testing:

```
## OAuth Testing Results

### Basic Flow
- [ ] Application loads without errors
- [ ] Login page displays correctly
- [ ] Google OAuth popup appears
- [ ] User can complete sign-in
- [ ] User is redirected after login

### Admin Access
- [ ] Admin user can access /admin
- [ ] Non-admin user is denied /admin access
- [ ] Proper error messages displayed

### Persistence
- [ ] User remains logged in after refresh
- [ ] Logout clears user data
- [ ] Session data is properly stored

### Console Errors
- [ ] No JavaScript errors in console
- [ ] No network request failures
- [ ] Google OAuth script loads successfully

### Issues Found
[Document any issues discovered during testing]

### Fixes Applied
[Document any fixes implemented]
```
