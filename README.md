# Minecraft Voting System

A Minecraft-themed voting system with user authentication and role-based access (Admin/User).

## Features

- 🎮 Minecraft-themed UI with pixel art style
- ⚒️ Custom pickaxe cursor
- 👤 User authentication (Login/Signup)
- 🔐 Role-based access control (Admin/User)
- 📊 Dashboard with role-specific features
- 🗄️ MySQL/MariaDB database for data storage
- 🐘 PHP backend (no Node.js required!)

## Requirements

- PHP 7.4 or higher
- MySQL or MariaDB
- Web server (Apache, Nginx, or PHP built-in server)
- phpMyAdmin (optional, for database management)

## Setup Instructions

### 1. Database Setup

**Option A: Import SQL file (Recommended)**
1. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
2. Create a new database named `minecraft_voting` (or any name you prefer)
3. Select the database
4. Go to the "Import" tab
5. Choose the `database.sql` file and click "Go"

**Option B: Let PHP create it automatically**
- The PHP backend will automatically create the database and tables on first API call
- Just make sure your MySQL user has permission to create databases

### 2. Configure Database Connection

Edit `config.php` and update the database credentials:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');           // Your MySQL username
define('DB_PASSWORD', '');           // Your MySQL password
define('DB_NAME', 'minecraft_voting'); // Your database name
```

### 3. Set Up Web Server

**Option A: Using XAMPP/WAMP/MAMP (Easiest)**
1. Install XAMPP, WAMP, or MAMP
2. Copy your project folder to the web server directory:
   - XAMPP: `C:\xampp\htdocs\`
   - WAMP: `C:\wamp64\www\`
   - MAMP: `/Applications/MAMP/htdocs/`
3. Start Apache and MySQL from the control panel
4. Access: `http://localhost/your-folder-name/index.html`

**Option B: Using PHP Built-in Server**
1. Open terminal/command prompt in your project folder
2. Run: `php -S localhost:8000`
3. Access: `http://localhost:8000/index.html`

**Option C: Using Live Server (VS Code Extension)**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` → "Open with Live Server"

### 4. Access the Application

Open `index.html` in your browser or navigate to your web server URL.

## Default Accounts

The system comes with two default accounts (created automatically):

**Admin Account:**
- Email: `admin@minecraft.com`
- Password: `admin123`
- Role: Admin

**User Account:**
- Email: `user@minecraft.com`
- Password: `user123`
- Role: User

## Project Structure

```
├── index.html          # Login/Signup page
├── index.css           # Minecraft-themed styles
├── index.js            # Authentication logic (frontend)
├── dashboard.html      # Dashboard page
├── dashboard.css       # Dashboard styles
├── dashboard.js        # Dashboard logic
├── config.php          # Database configuration
├── api/
│   ├── login.php       # Login API endpoint
│   ├── signup.php      # Signup API endpoint
│   └── user.php        # Get user info endpoint
├── database.sql        # SQL schema
├── .htaccess          # Apache configuration
└── README.md          # This file
```

## API Endpoints

All endpoints return JSON responses:

- `POST api/login.php` - Authenticate and login
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `POST api/signup.php` - Create a new user account
  ```json
  {
    "fullName": "John Doe",
    "email": "user@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }
  ```

- `GET api/user.php?id=1` - Get user information

## Troubleshooting

### Database Connection Error
- Check that MySQL/MariaDB is running
- Verify database credentials in `config.php`
- Make sure the database exists (or let PHP create it automatically)

### CORS Errors
- If accessing from `file://` protocol, use a web server instead
- The `.htaccess` file should handle CORS for Apache
- For other servers, CORS headers are set in each PHP file

### API Not Working
- Make sure you're using a web server (not opening HTML files directly)
- Check browser console for errors
- Verify PHP is enabled in your web server
- Check that the `api/` folder is accessible

### Passwords Not Working
- Default passwords are: `admin123` and `user123`
- Passwords are hashed with PHP's `password_hash()` function
- If you manually imported SQL, you may need to reset passwords

## Security Notes

- Passwords are hashed using PHP's `password_hash()` with bcrypt
- SQL injection protection using prepared statements
- Input validation on all endpoints
- Session data stored in browser sessionStorage (consider server-side sessions for production)

## Production Deployment

Before deploying to production:

1. **Update `config.php`:**
   - Use strong database credentials
   - Consider environment variables for sensitive data

2. **Security:**
   - Enable HTTPS
   - Use server-side sessions instead of sessionStorage
   - Add rate limiting
   - Implement CSRF protection
   - Sanitize all user inputs

3. **Database:**
   - Use a dedicated database user with limited permissions
   - Regular backups
   - Strong database passwords

4. **PHP:**
   - Disable error display in production
   - Update PHP to latest stable version
   - Review PHP security settings

## Notes

- Make sure to add a `pickaxe.png` file (32x32 or 48x48 pixels) in the root directory for the custom cursor
- The database and tables will be created automatically on first API call if they don't exist
- User passwords are hashed using PHP's `password_hash()` function
- Session data is stored in browser sessionStorage (client-side)
