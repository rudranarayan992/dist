Gmail Clone
This project is a high-fidelity, front-end replica of the popular email client, Gmail. It is built using a modern web development stack including Vite, TypeScript, and Tailwind CSS. The goal is to replicate the look, feel, and essential interactive features of the Gmail interface within a single-page application.

Features
Modern Gmail UI: A visually accurate clone of the main Gmail interface, including the header, sidebar, and email list.

Dynamic Mail Views: Switch between different mail categories like Inbox, Starred, Sent, Drafts, and Trash.

Interactive Emails:

Click to open and view the full content of an email.

Star, delete, reply to, and forward emails.

Simulated "Send" functionality that moves composed emails to the Sent folder.

Compose Functionality: A draggable "New Message" modal for writing emails.

Live Search: Filter emails in the current view in real-time.

Integrated Account Page: Seamlessly transition to a replica of the "Manage your Google Account" page.

Personalized Profile: An interactive profile pop-over showing user details.

Responsive Design: The layout is optimized for a desktop viewing experience.

Tech Stack
Build Tool: Vite

Language: TypeScript

Styling: Tailwind CSS

Linting: ESLint

Getting Started
Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

Prerequisites
You need to have Node.js (which includes npm) installed on your computer.

Installation
Clone the repository:
bash ``` 
git clone [https://github.com/rudranarayan992/gmail-clone.git](https://github.com/rudranarayan992/gmail-clone.git)

bash ``` 

Navigate to the project directory:

cd gmail-clone

Install NPM packages:

npm install

Run the development server:

npm run dev

Open your browser and navigate to the local URL provided (usually http://localhost:5173).

Project Structure
Here is a look at the files in the project repository.

rudra@jarvis-3:~/gmail-clone$ ls -l
total 16
drwxr-xr-x 2 rudra rudra  512 Sep  7 19:02 .bolt
-rw-r--r-- 1 rudra rudra  173 Sep  7 19:02 .gitignore
-rw-r--r-- 1 rudra rudra 1532 Sep  7 19:02 README.md
-rw-r--r-- 1 rudra rudra  458 Sep  7 19:02 eslint.config.js
-rw-r--r-- 1 rudra rudra 1238 Sep  7 19:02 index.html
-rw-r--r-- 1 rudra rudra 483k Sep  7 19:02 package-lock.json
-rw-r--r-- 1 rudra rudra  742 Sep  7 19:02 package.json
-rw-r--r-- 1 rudra rudra  121 Sep  7 19:02 postcss.config.js
drwxr-xr-x 3 rudra rudra 1024 Sep  7 19:02 src
-rw-r--r-- 1 rudra rudra  214 Sep  7 19:02 tailwind.config.js
-rw-r--r-- 1 rudra rudra  310 Sep  7 19:02 tsconfig.app.json
-rw-r--r-- 1 rudra rudra  489 Sep  7 19:02 tsconfig.json
-rw-r--r-- 1 rudra rudra  256 Sep  7 19:02 tsconfig.node.json
-rw-r--r-- 1 rudra rudra  630 Sep  7 19:02 vite.config.ts

This project was created to demonstrate front-end development skills by cloning a complex, real-world application.
