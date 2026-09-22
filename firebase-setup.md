# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "angular-portfolio")
4. Disable Google Analytics (optional)
5. Click "Create project"

## 2. Set Up Realtime Database

1. In Firebase Console, go to "Build" > "Firestore Database"
2. OR go to "Realtime Database" for this example
3. Click "Create database"
4. Start in "test mode" (allow read/write for everyone)
5. Choose a location for your database

## 3. Add Sample Data

After creating the database, add some sample data:

```json
{
  "projects": [
    {
      "id": "1",
      "title": "Portfolio Website",
      "description": "A modern responsive portfolio website built with Angular",
      "image": "https://via.placeholder.com/300x200?text=Portfolio",
      "demo_url": "https://demo.example.com",
      "github_url": "https://github.com/krishpaul/portfolio",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    },
    {
      "id": "2",
      "title": "Task Management App",
      "description": "A full-stack task management application with real-time updates",
      "image": "https://via.placeholder.com/300x200?text=Task+App",
      "demo_url": "https://task-demo.example.com",
      "github_url": "https://github.com/krishpaul/task-manager",
      "created_at": "2024-01-02T00:00:00Z",
      "updated_at": "2024-01-02T00:00:00Z"
    },
    {
      "id": "3",
      "title": "E-commerce Platform",
      "description": "Complete e-commerce solution with payment integration",
      "image": "https://via.placeholder.com/300x200?text=E-commerce",
      "demo_url": "https://shop-demo.example.com",
      "github_url": "https://github.com/krishpaul/ecommerce",
      "created_at": "2024-01-03T00:00:00Z",
      "updated_at": "2024-01-03T00:00:00Z"
    }
  ]
}
```

## 4. Get Firebase Configuration

1. In Firebase Console, click the web icon (</>) in the project overview
2. Register your app
3. Copy the Firebase configuration object
4. This will be used in the Angular app

## 5. Deploy to Firebase Hosting (Optional)

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init`
4. Deploy: `firebase deploy`