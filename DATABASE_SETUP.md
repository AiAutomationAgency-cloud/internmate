# Database Setup Guide

## Overview
CareerBoost uses PostgreSQL as its primary database with Drizzle ORM for type-safe database operations.

## Local Development Setup

### Database Configuration
- **Database Provider**: Replit PostgreSQL (auto-provisioned)
- **ORM**: Drizzle ORM with Neon serverless driver
- **Schema Management**: Migration-based with `drizzle-kit`

### Environment Variables
The following environment variables are automatically configured:
```
DATABASE_URL=postgresql://[auto-generated]
PGHOST=[auto-generated]
PGUSER=[auto-generated] 
PGPASSWORD=[auto-generated]
PGDATABASE=[auto-generated]
PGPORT=5432
```

### Schema Management
```bash
# Apply schema changes
npm run db:push

# Check schema status
npx drizzle-kit introspect
```

## Database Schema

### Tables Created:
1. **users** - User account information
2. **resumes** - User resumes with ATS scores
3. **applications** - Job application tracking
4. **user_profiles** - Extended user profile data

### Key Features:
- Foreign key relationships between tables
- JSON columns for flexible data storage (skills, preferences)
- Timestamps for created_at and updated_at
- Unique constraints on email and supabase_id

## Deployment Database Setup

### For Vercel Deployment:
1. **Database Provider Options:**
   - Neon (Recommended for serverless)
   - Railway
   - Supabase PostgreSQL
   - PlanetScale (MySQL alternative)

2. **Environment Variables for Production:**
   ```
   DATABASE_URL=your_production_database_url
   NODE_ENV=production
   ```

3. **Schema Migration:**
   ```bash
   # After setting DATABASE_URL
   npm run db:push
   ```

### For Other Platforms:
- Ensure PostgreSQL 12+ compatibility
- Set proper connection pooling
- Configure SSL connections for production

## Database Operations

### CRUD Operations Available:
- User management (create, read, update)
- Resume storage and retrieval
- Application tracking
- Profile management

### API Endpoints:
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `GET /api/users/email/:email` - Get user by email
- `GET /api/users/supabase/:supabaseId` - Get user by Supabase ID
- `GET /api/users/:userId/resumes` - Get user's resumes
- `POST /api/users/:userId/resumes` - Create new resume

## Testing Database Connection

### Health Check:
```bash
curl http://localhost:5000/api/health
```

### Test User Creation:
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","full_name":"Test User","supabase_id":"test-123"}'
```

### Test User Retrieval:
```bash
curl http://localhost:5000/api/users/email/test@example.com
```

## Troubleshooting

### Common Issues:
1. **Connection Timeout**: Check DATABASE_URL format
2. **Schema Errors**: Run `npm run db:push` to sync schema
3. **Authentication**: Verify Supabase integration settings

### Debug Commands:
```bash
# Check database connection
node -e "console.log(process.env.DATABASE_URL ? 'DB URL Set' : 'DB URL Missing')"

# Test connection
npm run check
```

## Security Notes
- Database credentials are automatically managed by Replit
- Production databases should use SSL connections
- Implement proper access controls for production deployment
- Use environment variables for all sensitive configuration