# Expo SDK 52 to SDK 53 Upgrade Guide

## 🚀 **Safe Upgrade Process**

### **Step 1: Backup Your Project**
```bash
# Create a backup of your current project
cp -r . ../lynkt-backup-sdk52
```

### **Step 2: Clean Installation**
```bash
# Remove node_modules and lock files
rm -rf node_modules
rm package-lock.json
rm yarn.lock

# Clear Expo cache
npx expo install --fix
```

### **Step 3: Install Dependencies**
```bash
# Install all dependencies with SDK 53
npm install

# Install Expo CLI globally (if not already installed)
npm install -g @expo/cli
```

### **Step 4: Update Expo CLI**
```bash
# Update to latest Expo CLI
npm install -g @expo/cli@latest
```

### **Step 5: Clear Metro Cache**
```bash
# Clear Metro bundler cache
npx expo start --clear
```

## 🔧 **Key Changes in SDK 53**

### **Updated Dependencies:**
- ✅ `expo`: `~52.0.37` → `~53.0.0`
- ✅ `jest-expo`: `~52.0.4` → `~53.0.0`
- ✅ `@expo/vector-icons`: `^14.0.2` → `^14.0.4`

### **Compatible Dependencies (No Changes Needed):**
- ✅ All React Navigation packages
- ✅ Supabase client
- ✅ All React Native packages
- ✅ All Expo modules
- ✅ All UI libraries

## 🛠️ **Post-Upgrade Steps**

### **Step 6: Test Your App**
```bash
# Start the development server
npx expo start

# Test on different platforms
npx expo start --android
npx expo start --ios
npx expo start --web
```

### **Step 7: Verify Functionality**
- ✅ Test image uploads
- ✅ Test mute/unmute functionality
- ✅ Test navigation
- ✅ Test all screens
- ✅ Test database operations

## 🚨 **Potential Issues & Solutions**

### **Issue 1: Metro Cache Problems**
```bash
# Solution: Clear cache and restart
npx expo start --clear
```

### **Issue 2: Dependency Conflicts**
```bash
# Solution: Force resolution
npx expo install --fix
```

### **Issue 3: TypeScript Errors**
```bash
# Solution: Update TypeScript types
npm install @types/react@latest
```

## 📱 **Testing Checklist**

### **Core Features:**
- [ ] App launches without errors
- [ ] Navigation works (drawer, tabs, stack)
- [ ] Image uploads work
- [ ] Database operations work
- [ ] Mute/unmute functionality works
- [ ] All screens render correctly

### **Platform Specific:**
- [ ] Android: All features work
- [ ] iOS: All features work
- [ ] Web: All features work

## 🔄 **Rollback Plan**

If issues occur, you can rollback:
```bash
# Restore from backup
rm -rf .
cp -r ../lynkt-backup-sdk52 .
npm install
```

## ✅ **Success Indicators**

- App starts without errors
- All existing functionality works
- No console errors
- Performance is maintained or improved
- All dependencies resolve correctly

## 📞 **Support**

If you encounter issues:
1. Check Expo SDK 53 migration guide
2. Clear cache and restart
3. Check for dependency conflicts
4. Verify all imports are correct 