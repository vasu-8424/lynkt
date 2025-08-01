#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Starting Expo SDK 52 to SDK 53 Upgrade...\n');

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function executeCommand(command, description) {
  try {
    log(`📋 ${description}...`, 'blue');
    execSync(command, { stdio: 'inherit' });
    log(`✅ ${description} completed successfully`, 'green');
    return true;
  } catch (error) {
    log(`❌ ${description} failed: ${error.message}`, 'red');
    return false;
  }
}

function backupProject() {
  const backupDir = path.join(__dirname, '..', 'lynkt-backup-sdk52');
  
  if (fs.existsSync(backupDir)) {
    log('⚠️  Backup directory already exists. Removing old backup...', 'yellow');
    fs.rmSync(backupDir, { recursive: true, force: true });
  }
  
  log('📦 Creating backup of current project...', 'blue');
  fs.cpSync(__dirname, backupDir, { recursive: true });
  log('✅ Backup created successfully', 'green');
}

function cleanInstallation() {
  const nodeModulesPath = path.join(__dirname, 'node_modules');
  const packageLockPath = path.join(__dirname, 'package-lock.json');
  const yarnLockPath = path.join(__dirname, 'yarn.lock');
  
  // Remove node_modules
  if (fs.existsSync(nodeModulesPath)) {
    log('🗑️  Removing node_modules...', 'blue');
    fs.rmSync(nodeModulesPath, { recursive: true, force: true });
  }
  
  // Remove lock files
  if (fs.existsSync(packageLockPath)) {
    fs.unlinkSync(packageLockPath);
  }
  
  if (fs.existsSync(yarnLockPath)) {
    fs.unlinkSync(yarnLockPath);
  }
  
  log('✅ Clean installation completed', 'green');
}

function installDependencies() {
  log('📦 Installing dependencies with SDK 53...', 'blue');
  
  if (!executeCommand('npm install', 'Installing dependencies')) {
    throw new Error('Failed to install dependencies');
  }
  
  if (!executeCommand('npx expo install --fix', 'Fixing Expo dependencies')) {
    throw new Error('Failed to fix Expo dependencies');
  }
}

function updateExpoCLI() {
  log('🔄 Updating Expo CLI...', 'blue');
  
  if (!executeCommand('npm install -g @expo/cli@latest', 'Updating Expo CLI')) {
    log('⚠️  Failed to update Expo CLI globally. Continuing with local version...', 'yellow');
  }
}

function clearCache() {
  log('🧹 Clearing Metro cache...', 'blue');
  
  if (!executeCommand('npx expo start --clear --no-dev --minify', 'Clearing cache')) {
    log('⚠️  Cache clearing failed. You may need to clear manually.', 'yellow');
  }
}

function testApp() {
  log('🧪 Testing app startup...', 'blue');
  
  // Start the app in a separate process
  const testProcess = execSync('npx expo start --no-dev --minify', { 
    stdio: 'pipe',
    timeout: 30000 // 30 seconds timeout
  });
  
  log('✅ App starts successfully', 'green');
}

function main() {
  try {
    log('🎯 Starting upgrade process...', 'green');
    
    // Step 1: Backup
    backupProject();
    
    // Step 2: Clean installation
    cleanInstallation();
    
    // Step 3: Install dependencies
    installDependencies();
    
    // Step 4: Update Expo CLI
    updateExpoCLI();
    
    // Step 5: Clear cache
    clearCache();
    
    log('\n🎉 Upgrade completed successfully!', 'green');
    log('\n📋 Next steps:', 'blue');
    log('1. Run: npx expo start', 'yellow');
    log('2. Test your app on different platforms', 'yellow');
    log('3. Verify all functionality works', 'yellow');
    log('4. Check the upgrade guide for detailed testing steps', 'yellow');
    
    log('\n🔄 If you need to rollback:', 'blue');
    log('1. Stop the development server', 'yellow');
    log('2. Run: rm -rf .', 'yellow');
    log('3. Run: cp -r ../lynkt-backup-sdk52 .', 'yellow');
    log('4. Run: npm install', 'yellow');
    
  } catch (error) {
    log(`\n❌ Upgrade failed: ${error.message}`, 'red');
    log('\n🔄 Rolling back to previous version...', 'yellow');
    
    // Rollback logic
    const backupDir = path.join(__dirname, '..', 'lynkt-backup-sdk52');
    if (fs.existsSync(backupDir)) {
      fs.rmSync(__dirname, { recursive: true, force: true });
      fs.cpSync(backupDir, __dirname, { recursive: true });
      log('✅ Rollback completed. Your project is restored to SDK 52.', 'green');
    }
    
    process.exit(1);
  }
}

// Run the upgrade
main(); 