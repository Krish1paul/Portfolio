# Portfolio API Backend

This directory contains the PHP backend for the Angular portfolio application.

## Setup Instructions

### Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web server (Apache/Nginx with PHP support)

### Database Setup

1. **Import Database**
   ```bash
   # Start MySQL/MariaDB service
   # For XAMPP: Start Apache and MySQL from XAMPP control panel

   # Import the database schema
   mysql -u root -p < create_database.sql
   ```
   - Enter your MySQL password when prompted
   - If you don't have a password, press Enter

2. **Verify Database**
   ```sql
   mysql -u root -p -e "USE portfolio_db; SELECT * FROM projects;"
   ```

### API Endpoints

- **Get Projects**: `http://localhost/portfolio-api/getProjects.php`
  - Method: GET
  - Returns: JSON array of projects

### Testing the API

1. Place this directory in your web server's root (e.g., `/htdocs/portfolio-api` for XAMPP)
2. Access the API directly in browser: `http://localhost/portfolio-api/getProjects.php`
3. Or test with curl:
   ```bash
   curl http://localhost/portfolio-api/getProjects.php
   ```

### Error Handling

The API includes error handling for:
- Database connection failures
- Query execution errors
- Invalid HTTP methods

### CORS Support

The API includes CORS headers to allow requests from the Angular development server (localhost:4200).

### File Structure

```
portfolio-api/
├── create_database.sql    # Database schema and sample data
├── db.php                # Database configuration
├── getProjects.php        # Main API endpoint
└── README.md             # This file
```

### Troubleshooting

1. **"Database connection failed"**
   - Verify MySQL is running
   - Check database credentials in `getProjects.php`
   - Ensure database exists

2. **"Access Denied" error**
   - Check MySQL user permissions
   - Verify password is correct

3. **Empty results**
   - Run the SQL script to insert sample data
   - Check if `projects` table exists

### Security Notes

- This is a development setup
- In production, you should:
  - Add authentication
  - Use environment variables for credentials
  - Implement rate limiting
  - Add input validation
  - Use HTTPS