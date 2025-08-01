# Mute Functionality Implementation

## Overview
This document describes the implementation of the mute/unmute functionality for the social media feature in the Lynkt app.

## Features Implemented

### 1. Database Schema
- **Table**: `muted_accounts`
- **Purpose**: Tracks which users have muted other users
- **Columns**:
  - `id` (uuid, primary key)
  - `muted_by_user_id` (uuid, references auth.users)
  - `muted_user_id` (uuid, references auth.users)
  - `created_at` (timestamptz)
- **Constraints**: Unique constraint on (muted_by_user_id, muted_user_id)

### 2. UI Components Updated

#### ThreeDotsMenu Component
- **Location**: `component/socialmedia/ThreeDotsMenu.tsx`
- **Changes**:
  - Added `onUnmute` prop
  - Added `isMuted` prop
  - Dynamic menu text: "Mute Account" or "Unmute Account"
  - Conditional action based on current mute status

#### PostCard Component
- **Location**: `component/socialmedia/PostCard.tsx`
- **Changes**:
  - Added mute status checking
  - Added mute/unmute handlers
  - Added mute icon display when account is muted
  - Added `onMuteStatusChange` callback prop
  - Database integration for mute operations

#### SocialMediaDashboard Component
- **Location**: `app/(screens)/SocialMediaDashboard.tsx`
- **Changes**:
  - Updated post fetching to exclude muted accounts
  - Added refresh callback for mute status changes
  - Enhanced refresh functionality

### 3. User Experience

#### Muting an Account
1. User clicks the three dots menu on any post
2. Selects "Mute Account"
3. Account is muted and posts are hidden from feed
4. Mute icon appears next to the account name
5. Success message is shown

#### Unmuting an Account
1. User clicks the three dots menu on a post from a muted account
2. Selects "Unmute Account"
3. Account is unmuted and posts become visible again
4. Mute icon disappears
5. Success message is shown

#### Visual Indicators
- **Mute Icon**: Volume-mute icon appears next to muted accounts
- **Menu Text**: Changes dynamically between "Mute Account" and "Unmute Account"
- **Feed Filtering**: Posts from muted accounts are automatically hidden

### 4. Database Operations

#### Mute Account
```sql
INSERT INTO muted_accounts (muted_by_user_id, muted_user_id)
VALUES (current_user_id, target_user_id);
```

#### Unmute Account
```sql
DELETE FROM muted_accounts 
WHERE muted_by_user_id = current_user_id 
AND muted_user_id = target_user_id;
```

#### Filter Posts
```sql
SELECT * FROM posts 
WHERE user_id NOT IN (
  SELECT muted_user_id 
  FROM muted_accounts 
  WHERE muted_by_user_id = current_user_id
);
```

### 5. Security
- Row Level Security (RLS) enabled on `muted_accounts` table
- Users can only manage their own mute relationships
- Proper authentication checks before operations

### 6. Files Modified
1. `supabase/migration/create_muted_accounts.sql` - Database schema
2. `component/socialmedia/ThreeDotsMenu.tsx` - Menu component
3. `component/socialmedia/PostCard.tsx` - Post display component
4. `app/(screens)/SocialMediaDashboard.tsx` - Main dashboard

## Usage
The mute functionality is automatically available in the social media feed. Users can mute/unmute accounts through the three dots menu on any post, and the changes are immediately reflected in the feed. 