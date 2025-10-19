# Wesley's Terminal — Interactive Portfolio

An **interactive portfolio** built with **React**, designed to simulate a **command-line terminal** interface.  
Visitors can explore portfolio sections like *About, Projects, Skills, Soft Skills, Languages,* and *Contact* using terminal commands.

---

## Technologies Used

This project was developed with:

- **React** — UI component library  
- **Tailwind CSS** — utility-first CSS framework for fast and responsive design  
- **Framer Motion** — animation and transitions  
- **JavaScript (JSX)** — programming language  
- **Vite** — fast frontend build tool  

---

##  Project Structure

```
wesley-portfolio/
├── public/
│   └── media/
│       ├── hackermusic.mp3
│       └── hackermode.mp4
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── terminal/
│   │   │   ├── ASCIIArt.jsx
│   │   │   ├── CommandInput.jsx
│   │   │   ├── TerminalOutput.jsx
│   │   └── Terminal.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── pnpm-lock.yaml
└── vite.config.js
```

---

##  How to Run Locally

1. **Clone the repository**
   ```bash
   git clone <YOUR_REPOSITORY_URL>
   cd wesley-portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```
   *(You can also use `npm install` or `yarn install`)*

3. **Start the development server**
   ```bash
   pnpm run dev
   ```

   The app will be available at `http://localhost:5173`.

---

##  Terminal Commands

Once the terminal loads, type `help` to see all available commands:

| Command | Description |
|----------|-------------|
| `help` | Shows the list of commands |
| `ls` | Lists available sections |
| `cd [dir]` | Enter a directory (e.g., `cd about`) |
| `cd ..` | Go back to the root directory |
| `cat [dir]` | Displays content of a directory |
| `clear` | Clears the terminal screen |
| `bash` | Restarts the terminal |
| `about` | Displays information about the developer |
| `projects` | Shows featured projects |
| `skills` | Lists technical skills |
| `softskills` | Lists personal/soft skills |
| `languages` | Shows language proficiency |
| `contact` | Displays contact information |
| `github` | Opens the developer’s GitHub profile |
| `doom` | Laucn doom emulator in-page |
| `hackermode` | Activates a secret hacker-themed mode with visuals and sound |
| `exit` or `CTRL + C` | Exits HackerMode |

---

##  Component Overview

### **`Terminal.jsx`**
Main interactive component that controls terminal logic, command execution, and dynamic UI updates.  
It defines the virtual file system and manages HackerMode (which triggers background video and sound from `/public/media`).

### **`ASCIIArt.jsx`**
Displays the ASCII logo art and a welcome subtitle at terminal startup.

### **`CommandInput.jsx`**
Handles command input, autocomplete suggestions, and command history navigation (via arrow keys and Tab).

### **`TerminalOutput.jsx`**
Renders the terminal output with animated transitions, supporting multiple line types (`command`, `output`, `error`, `success`).

---

##  Media Files

The **HackerMode** feature uses the following media located in `/public/media`:
- `hackermusic.mp3` — background soundtrack when HackerMode is active  
- `hackermode.mp4` — looping visual background

---

##  Customization

All portfolio sections (About, Projects, Skills, SoftSkills, Languages, Contact) are defined inside  
`src/components/Terminal.jsx` within the `fileSystem` object.  
You can edit these directly to personalize content.

---

##  Contact

**Developer:** Wesley Puntel (WPNTL)  
- **GitHub:** [WPNTL](https://github.com/WPNTL)  
- **LinkedIn:** [linkedin.com/in/wesleypuntel](https://www.linkedin.com/in/wesleypuntel/)  
- **Email:** [wesleypuntel@gmail.com](mailto:wesleypuntel@gmail.com)
