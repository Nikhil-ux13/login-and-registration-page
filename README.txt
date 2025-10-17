==========================================
OTP VERIFICATION PROJECT (Node.js + Brevo)
==========================================

Developed by: Nikhil Sharma
Tech Stack: Node.js, Express.js, Brevo API
------------------------------------------

📦 PROJECT DESCRIPTION
This project implements an email-based OTP verification system.
It uses Brevo’s transactional API to send OTPs to users' email addresses.

------------------------------------------
⚙️ REQUIREMENTS
------------------------------------------
- Node.js (v16 or higher)
- npm (comes with Node.js)

------------------------------------------
🪜 SETUP & INSTALLATION
------------------------------------------
1. Extract the ZIP file to your desired folder.

2. Open the terminal or command prompt inside the project directory.

3. Install dependencies:
   > npm install

4. Start the server:
   > node server.js
   (or if nodemon is installed)
   > npx nodemon server.js

5. Once the server is running
   http://localhost:5000

6.  open your browser and go to site using run option (index.html) in IDE.

------------------------------------------
✉️ OTP FUNCTIONALITY
------------------------------------------
- Enter your email in the popup and click "Get OTP".
- The system generates a one-time password and sends it via Brevo.
- Check your email inbox for the OTP.
- Enter the OTP on the page and click "Verify".
- You will see a verification success message.
- The generated OTP is also logged in the terminal for testing.


------------------------------------------
END OF FILE
------------------------------------------
