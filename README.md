## Food Fest Ticket Landing

### Project Overview

Food Fest Ticket Landing is a sleek, responsive, single-page prototype web application built with Vue.js. The application serves as an event registration and ticket exploration for the upcoming Cape Town Food Fest, allowing users to browse premium pass packages and event details.

This application serves as an interactive ticket landing layout for food enthusiasts to explore event options and manage their experience. It functions as a clean, modular frontend foundation designed to integrate smoothly with modern content management and ticketing workflows.

The application handles theme toggling gracefully. It implements a global-to-scoped style inheritance model that injects a seamless Dark Mode theme toggle across the interface without modifying or disrupting the pre-existing scoped component styles.


##  Features

- **Festive Styling:** A warm color palette tailored for a festival event.
- **Dynamic Header:** A custom CSS sunset gradient heading.
- **Interactive Ticket Cards:** Feature badges, smooth hover lift animations, and a functional favorite toggle button.
- **Dark Mode:** comprehensive dark theme styling entirely from global variables.
- **Responsive Styling:** Built with CSS layout strategies to deliver a beautiful, seamless design.

## Interface Preview

![main page image](https://i.ibb.co/sd0J0hL5/Screenshot-2026-06-24-100849.png)

![dark mode image](https://i.ibb.co/Y4KGHkbq/Screenshot-2026-06-24-100920.png)
---

# Tech Stack
**Framework:** Vue.js 
**Build Tool:** Vite 
**Styling:** Custom CSS 

---

## i. Installation and Run Instructions

Follow these step-by-step terminal commands to clone the source code, configure the project environment, and launch the development server locally on your machine:

### 1. Clone the Repository
git clone https://github.com/YOUR_GITHUB_USERNAME/food-fest-ticket-landing.git

### 2. Install Dependencies
cd food-fest-ticket-landing
npm install

### 3. Run the Application
npm run dev

## Project Structure
To run this properly, organize your files inside your project's `src/` directory like this:

```
src/

app.vue
components/
 - Header.vue
 - TicketCard.vue
router/
 - index.js
stores/
 - index.js
ticket.js
main.js
```

### 4. Preview the Application
Once compilation completes successfully, hold down your keyboard's Ctrl key and click the local development URL address provided in the terminal output (typically http://localhost:5173/) to open and interact with your catalogue in your web browser!

