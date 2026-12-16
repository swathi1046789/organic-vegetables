# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Issue 1: npm install fails
**Error**: `npm ERR! code ERESOLVE`

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rmdir /s /q node_modules
del package-lock.json

# Reinstall with legacy peer deps
npm install --legacy-peer-deps
```

#### Issue 2: Port 3000 already in use
**Error**: `Something is already running on port 3000`

**Solution**:
```bash
# Find and kill the process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or let React use a different port
# It will prompt: "Would you like to run the app on another port instead?"
# Type 'Y' and press Enter
```

### Runtime Issues

#### Issue 3: Blank white screen
**Symptoms**: App loads but shows blank page

**Solution**:
1. Check browser console (F12) for errors
2. Clear browser cache (Ctrl + Shift + Delete)
3. Hard refresh (Ctrl + Shift + R)
4. Check if JavaScript is enabled
5. Try incognito/private mode

#### Issue 4: Routes not working
**Symptoms**: Clicking links doesn't navigate

**Solution**:
1. Ensure React Router DOM is installed:
```bash
npm install react-router-dom
```

2. Check App.js has BrowserRouter wrapper
3. Clear localStorage:
```javascript
// In browser console
localStorage.clear()
```

#### Issue 5: Styling not loading
**Symptoms**: Page loads but looks unstyled

**Solution**:
1. Check CSS imports in components
2. Verify CSS files exist
3. Check for CSS syntax errors
4. Clear browser cache
5. Restart development server

### Authentication Issues

#### Issue 6: Can't login
**Symptoms**: Login button doesn't work

**Solution**:
1. Check browser console for errors
2. Verify form validation is passing
3. Check localStorage permissions
4. Try different user type (Admin/Consumer/Driver)
5. Use any email/password (mock authentication)

#### Issue 7: Logged out automatically
**Symptoms**: Gets logged out when refreshing

**Solution**:
Currently using localStorage for persistence. Ensure:
1. Browser allows localStorage
2. Not in incognito mode (some browsers clear storage)
3. localStorage not cleared by extensions

### Data Issues

#### Issue 8: Cart items disappear
**Symptoms**: Cart empties on refresh

**Solution**:
Cart uses localStorage. Check:
```javascript
// In browser console
console.log(localStorage.getItem('cart'));

// If null, cart is empty - this is normal behavior
// Add items again
```

#### Issue 9: Orders not showing
**Symptoms**: Order history is empty

**Solution**:
Orders are stored in localStorage after checkout:
```javascript
// Check orders in console
console.log(localStorage.getItem('orders'));

// To add test data:
localStorage.setItem('orders', JSON.stringify([...]));
```

### UI Issues

#### Issue 10: Images/Icons not showing
**Symptoms**: Vegetable images or icons missing

**Solution**:
Currently using emoji icons. Ensure:
1. Browser supports emoji rendering
2. Font rendering is enabled
3. No ad-blockers interfering

#### Issue 11: Responsive design broken
**Symptoms**: Mobile view doesn't work properly

**Solution**:
1. Check viewport meta tag in public/index.html
2. Test in browser dev tools (F12 → Toggle device toolbar)
3. Clear cache and hard refresh
4. Check CSS media queries

### Performance Issues

#### Issue 12: App is slow
**Symptoms**: Pages take long to load

**Solution**:
1. Clear browser cache
2. Close unnecessary browser tabs
3. Check for console errors
4. Reduce browser extensions
5. Use production build:
```bash
npm run build
npx serve -s build
```

#### Issue 13: Console warnings
**Symptoms**: Yellow warnings in console

**Solution**:
Common warnings and fixes:
- **Key prop warning**: Each item in list needs unique key
- **Dependency warning**: Update useEffect dependencies
- **Deprecated methods**: Check React version compatibility

### Development Server Issues

#### Issue 14: Changes not reflecting
**Symptoms**: Code changes don't show up

**Solution**:
1. Check if file is saved (Ctrl + S)
2. Wait for automatic reload
3. Manual refresh if needed (Ctrl + R)
4. Restart dev server (Ctrl + C, then npm start)
5. Check if watching the right files

#### Issue 15: Hot reload not working
**Symptoms**: Need to manually refresh every time

**Solution**:
1. Restart development server
2. Check if Fast Refresh is enabled
3. Clear .cache folder (if exists)
4. Reinstall dependencies

### Browser Compatibility

#### Issue 16: Works in Chrome but not other browsers
**Symptoms**: App works in one browser but not others

**Solution**:
Tested browsers:
- Chrome ✅
- Firefox ✅
- Edge ✅
- Safari ✅

If issues persist:
1. Update browser to latest version
2. Check console for specific errors
3. Enable JavaScript
4. Clear browser data

### Build Issues

#### Issue 17: npm run build fails
**Error**: Build fails with errors

**Solution**:
```bash
# Clean install
rmdir /s /q node_modules
del package-lock.json
npm install

# Try build again
npm run build
```

#### Issue 18: Build works but deploy fails
**Symptoms**: Local build successful but deployment fails

**Solution**:
1. Check environment variables
2. Verify build folder contents
3. Check deployment service logs
4. Ensure correct Node version

## Debugging Tips

### Enable React DevTools
1. Install React Developer Tools extension
2. Open DevTools (F12)
3. Go to Components tab
4. Inspect component state and props

### Check Application State
```javascript
// In browser console

// Check authentication
console.log(localStorage.getItem('token'));
console.log(localStorage.getItem('userType'));
console.log(localStorage.getItem('userName'));

// Check cart
console.log(JSON.parse(localStorage.getItem('cart')));

// Check orders
console.log(JSON.parse(localStorage.getItem('orders')));

// Clear all data
localStorage.clear();
```

### Network Debugging
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Check for failed requests
5. Inspect request/response

### Component Debugging
```javascript
// Add console.logs in components
console.log('Component mounted');
console.log('State:', state);
console.log('Props:', props);
```

## Reset Application

### Complete Reset
```bash
# Stop the server (Ctrl + C)

# Delete dependencies
rmdir /s /q node_modules
del package-lock.json

# Clear git cache (optional)
git clean -fdx

# Reinstall
npm install

# Start fresh
npm start
```

### Reset User Data
```javascript
// In browser console
localStorage.clear();
sessionStorage.clear();
// Then refresh page
```

## Getting Help

If issues persist:

1. **Check Console**: Always check browser console (F12) first
2. **Read Error Messages**: Error messages usually indicate the problem
3. **Google the Error**: Search for the exact error message
4. **Check Documentation**: Review README.md and other docs
5. **GitHub Issues**: Check if others have similar issues
6. **Stack Overflow**: Search for similar problems

## Reporting Bugs

When reporting a bug, include:
- **Browser**: Name and version
- **OS**: Windows/Mac/Linux version
- **Error Message**: Full error from console
- **Steps to Reproduce**: How to recreate the issue
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots**: If applicable

## Quick Fixes Checklist

Before asking for help, try:
- [ ] Restart development server
- [ ] Clear browser cache
- [ ] Hard refresh (Ctrl + Shift + R)
- [ ] Check browser console for errors
- [ ] Clear localStorage
- [ ] Try incognito/private mode
- [ ] Update Node.js and npm
- [ ] Reinstall dependencies
- [ ] Check for typos in code
- [ ] Verify file paths are correct

## Contact Support

For additional help:
- Email: support@organicveggies.com
- Phone: +1 (555) 123-4567

---

**Remember**: Most issues can be resolved by clearing cache, reinstalling dependencies, or restarting the development server!
