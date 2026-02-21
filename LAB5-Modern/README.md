# NorthStar Advisory Services – Dynamic View Generation Using EJS

## Project overview

This project implements a server-rendered internal client information portal for **NorthStar Advisory Services**.  
The application uses a shared layout, reusable partial templates, and a centralized JSON dataset to dynamically generate:

- A home page
- A client list page
- Individual client profile pages

All pages share a consistent header, navigation, and footer, and automatically reflect updates to the `clients.json` dataset.

## Technologies

- Node.js
- Express.js
- EJS template engine
- express-ejs-layouts
- JSON dataset
- Custom CSS styling

## Installation

1. Clone the repository:

   ```bash
   git clone <your-repo-url>.git
   cd northstar-advisory-portal
   ```
