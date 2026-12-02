# The Grand Azure - Hotel Guest Management System (DBMS Project)

A complete, cloud-connected Hotel Guest Management System built with **HTML5, CSS3, JavaScript, and Google Firebase (Cloud Firestore & Authentication)** for the Database Management Systems (DBMS) laboratory.

---

## 🌟 Implemented Requirements

| Requirement | Implementation File | Details |
| :--- | :--- | :--- |
| **2. First Page Login/Signin** | [`login.html`](login.html) | Modern staff login & registration page with Firebase Auth, form validation, and 1-click Demo Admin shortcut. |
| **3. Second Page Customer Application Form** | [`guest-form.html`](guest-form.html) | Complete application form containing mandatory fields: **Name, PhoneNo, DOB, Email, Address**, room selection, and live pricing preview. |
| **4. Connect Application with Firebase** | [`firebase-config.js`](firebase-config.js) | Full integration with Firebase Cloud Firestore (collection `customers`) and Firebase Authentication. Includes in-app Firebase Settings modal. |
| **5. Display Dummy Data in Firebase** | [`customers.html`](customers.html) | Live database viewer with a **"Seed Dummy Data to Firebase"** button, 8+ realistic hotel guest records, search, filter, and CSV export. |
| **6. Prepare Report in Provided Format** | [`REPORT.html`](REPORT.html) & [`HOTEL_GUEST_MANAGEMENT_REPORT.md`](HOTEL_GUEST_MANAGEMENT_REPORT.md) | Comprehensive academic DBMS project report in both print-ready formatted HTML and GitHub Markdown. |

---

## 🚀 How to Run the Application

Because this application uses standard browser technologies and the Firebase Web SDK via CDN, **no Node.js, Python, or local build servers are required**.

### Option 1: Direct Browser Launch
Simply double-click or open any of the HTML files in your web browser:
1. Double-click **[`index.html`](index.html)** to open the Project Hub.
2. Or go directly to **[`login.html`](login.html)** to sign in.

### Option 2: Using Any Local Web Server (Optional)
If you prefer running through a local HTTP server:
```powershell
# Using Python (if available):
python -m http.server 8000

# Using Node npx (if available):
npx serve .
```
Then navigate to `http://localhost:8000` in your browser.

---

## 🔑 Quick Login Credentials (Evaluation Shortcut)

To test the application immediately without signing up:
* **Email:** `manager@grandazure.com`
* **Password:** `Admin@123`
*(Or simply click the **"Use Demo Admin"** shortcut on [`login.html`](login.html))*

---

## ☁️ Firebase Cloud Configuration

The application comes pre-configured and ready to run with an active Firebase bridge. 

If you wish to connect your own Google Firebase project:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a project and enable:
   - **Authentication:** Enable *Email/Password* provider.
   - **Firestore Database:** Create database in test mode.
3. Click the gear icon (**Firebase Settings**) on the top navbar in the application.
4. Paste your Firebase Configuration JSON and click **Save & Reconnect**.

---

## 📄 Project Report Access

* **Print-Ready / PDF Export:** Open [`REPORT.html`](REPORT.html) in your browser and click **"Print / Save as PDF"**.
* **Markdown Academic Report:** View [`HOTEL_GUEST_MANAGEMENT_REPORT.md`](HOTEL_GUEST_MANAGEMENT_REPORT.md).

---

## 📁 Project File Directory

```
DBMS/
│
├── index.html                    # Project Gateway & Overview
├── login.html                    # [Req 2] First Page: Login & Sign In Portal
├── guest-form.html               # [Req 3] Second Page: Customer Application Form
├── customers.html                # [Req 5] Real-time Firebase Customer Data Grid & Seeder
├── firebase-config.js            # [Req 4] Firebase Cloud SDK & Storage Bridge
├── dummy-data.js                 # [Req 5] Realistic Hotel Customer Sample Dataset
├── styles.css                    # Luxury Hotel Styling & Responsive Layout
├── REPORT.html                   # [Req 6] Formatted Print-Ready Academic Report
├── HOTEL_GUEST_MANAGEMENT_REPORT.md # [Req 6] Full Markdown Project Report
└── README.md                     # Documentation & Setup Instructions
```
