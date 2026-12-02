# HOTEL GUEST MANAGEMENT SYSTEM
## Database Management Systems (DBMS) Laboratory Project Report

---

### **Project Metadata**
* **Project Title:** Hotel Guest Management System (HGMS)
* **Topic:** Hotel Guest Management
* **Course:** Database Management Systems (DBMS) Laboratory / Mini-Project
* **Database Platform:** Google Firebase Cloud Firestore (NoSQL Document Store)
* **Authentication Engine:** Firebase Authentication (Email/Password Provider)
* **Frontend Tech Stack:** HTML5, CSS3 (Modern Responsive UI / Glassmorphism), ES6 JavaScript
* **Date of Submission:** October 2026

---

## **Certificate of Originality & Declaration**

This is to certify that the project entitled **"Hotel Guest Management System"** is an authentic work carried out in fulfillment of the curriculum requirements for the **Database Management Systems Laboratory**. 

The system implements:
1. **First Page:** Staff Login & Signin Authentication Portal
2. **Second Page:** Customer Application Form with mandatory fields: `Name`, `PhoneNo`, `DOB`, `Email`, and `Address`
3. **Cloud Database Connection:** Seamless integration with Google Firebase Cloud Firestore
4. **Dummy Data Ingestion:** Cloud-seeded sample customer dataset with real-time UI data grid
5. **Academic Project Report:** Detailed system design, data dictionary, architecture, and validation

---

## **Executive Summary / Abstract**

The **Hotel Guest Management System (HGMS)** is an interactive cloud-connected web application designed to streamline guest reservations, front-desk customer registration, identity management, and room tracking for modern hospitality establishments.

Traditional manual hotel logbooks and standalone spreadsheets suffer from physical damage, slow guest lookup, lack of real-time multi-terminal access, and vulnerability to data loss. This project addresses these shortcomings by delivering a responsive web interface directly connected to **Google Firebase Cloud Firestore**.

The solution features:
* A dedicated **Login/Signin** portal for hotel front-desk staff.
* A comprehensive **Customer Application Form** collecting guest demographic attributes (`Name`, `PhoneNo`, `DOB`, `Email`, `Address`) alongside stay duration and room preferences.
* A real-time **Customer Database & Dummy Data Viewer** capable of seeding realistic customer datasets directly into Firebase with a single click, searching records, and exporting reports.
* A robust, zero-dependency client architecture that runs out-of-the-box on any modern web browser.

---

## **1. Introduction & Objectives**

### **1.1 Background**
The hospitality sector depends heavily on rapid, secure guest processing during check-in and check-out. Collecting accurate identity information—including date of birth, permanent residence, and government ID—is mandated by international tourism and law enforcement compliance standards.

### **1.2 Objectives**
The system fulfills five foundational criteria:
1. **Secure Access:** Front desk staff authentication (Sign in & Registration).
2. **Standardized Application Intake:** Structured customer registration capturing Name, PhoneNo, DOB, Email, and Address.
3. **Cloud DBMS Integration:** Direct persistence to Google Firebase Cloud Firestore.
4. **Dummy Data Visualization:** Interactive table showcasing sample hotel guests loaded from Firebase.
5. **System Documentation:** Full DBMS project reporting covering schema, architecture, and verification.

---

## **2. System Requirements Specification**

### **2.1 Hardware Requirements**
* **Processor:** Dual Core 2.0 GHz or higher (x86/x64 / Apple Silicon)
* **RAM:** 4 GB minimum (8 GB recommended)
* **Disk Space:** 50 MB for client codebase and assets
* **Display:** 1366 × 768 minimum display resolution
* **Network:** Standard broadband connection for Firebase Cloud communication

### **2.2 Software Requirements**
* **Operating System:** Windows 10/11, macOS, Linux
* **Web Browser:** Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari
* **Cloud Platform:** Google Firebase (App, Auth, and Cloud Firestore SDK v10)
* **Dependencies:** Zero local compilation or server installations required (runs via standard browser engine)

---

## **3. System Architecture**

The project implements a resilient 3-Tier Architecture:

```
+------------------------------------------------------------------------------------+
|                                PRESENTATION TIER                                   |
|  [login.html] (Page 1)    <--->    [guest-form.html] (Page 2)  <---> [customers.html] |
|  - Staff Login / Sign In           - Customer Application Form       - Realtime DB |
|  - Access Token Verification       - Name, Phone, DOB, Email, Addr   - Dummy Data  |
+------------------------------------------------------------------------------------+
                                          |
                                          v
+------------------------------------------------------------------------------------+
|                             APPLICATION & LOGIC TIER                               |
|                       [firebase-config.js] & [dummy-data.js]                       |
|  - Field Validation Engine               - Fallback LocalStorage Cache Bridge      |
|  - Room Tariff Calculator                - Dummy Batch Seeding Controller          |
+------------------------------------------------------------------------------------+
                                          |
                                          v  (HTTPS / TLS 1.3 / WebSocket)
+------------------------------------------------------------------------------------+
|                                CLOUD DATABASE TIER                                 |
|                           GOOGLE FIREBASE CLOUD SERVICES                           |
|      +--------------------------------+   +------------------------------------+   |
|      |      Firebase Authentication   |   |      Cloud Firestore Database      |   |
|      |  - User Credentials Store      |   |  - Collection: 'customers'         |   |
|      |  - JWT Session Tokens          |   |  - Real-time Document CRUD         |   |
|      +--------------------------------+   +------------------------------------+   |
+------------------------------------------------------------------------------------+
```

---

## **4. Database Design & Data Dictionary**

### **4.1 Entity Relationship Diagram (Mermaid Format)**

```mermaid
erDiagram
    STAFF_USER ||--o{ CUSTOMER : registers
    CUSTOMER ||--|| RESERVATION : holds

    STAFF_USER {
        string uid PK
        string name
        string email
        string role
    }

    CUSTOMER {
        string customerId PK
        string name "Customer Full Name"
        string phoneNo "Customer Phone Number"
        string dob "Date of Birth"
        string email "Customer Email Address"
        string address "Permanent Address"
        string idProofType "Passport / DL / National ID"
        string idProofNumber "Document ID"
    }

    RESERVATION {
        string reservationId PK
        string roomType "Suite / Deluxe / Standard"
        string roomNo "Allocated Room Number"
        date checkInDate "Check-In Date"
        date checkOutDate "Check-Out Date"
        int guestsCount "Number of Guests"
        string status "Checked-In / Reserved / Checked-Out"
        number totalAmount "Calculated Price"
        string specialRequests "Concierge Notes"
        timestamp createdAt "Registration Timestamp"
    }
```

### **4.2 Data Dictionary (Collection: `customers`)**

| Field Name | Type | Key / Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` / `docId` | String | Primary Key (PK) | Unique Firestore Document ID or Guest UID |
| `name` | String | NOT NULL, min 2 chars | Full Name of Customer / Guest |
| `phoneNo` | String | NOT NULL, E.164 pattern | Contact phone number with country dialing code |
| `dob` | Date | NOT NULL, Age ≥ 18 | Date of Birth for age verification |
| `email` | String | NOT NULL, RFC 5322 | Valid email for reservation confirmations & bills |
| `address` | String | NOT NULL, min 10 chars | Complete permanent residential street address |
| `roomType` | String | NOT NULL, Enum | Selected category (Deluxe, Presidential, etc.) |
| `roomNo` | String | NOT NULL | Allocated room designation (e.g. PH-01, 402) |
| `checkInDate` | Date | NOT NULL | Scheduled arrival date |
| `checkOutDate`| Date | CheckOut > CheckIn | Scheduled departure date |
| `guestsCount` | Integer| 1 ≤ count ≤ 6 | Number of guests sharing the room |
| `idProofType` | String | NOT NULL | Type of ID: Passport, Driver's License, etc. |
| `idProofNumber`| String | NOT NULL | Government document registration number |
| `status` | String | Enum | Current stay status: `Checked-In`, `Reserved`, `Checked-Out` |
| `totalAmount` | Number | Amount ≥ 0 | Total price calculated from nights stayed × tariff |
| `createdAt` | Timestamp | ISO 8601 | Server timestamp when the record was created |

### **4.3 Normalization Analysis**
* **1NF (First Normal Form):** All fields contain atomic (indivisible) scalar values. No repeating groups or nested arrays exist within the primary customer schema.
* **2NF (Second Normal Form):** Every non-key attribute is fully functionally dependent on the primary key (`id`).
* **3NF (Third Normal Form):** No transitive dependencies exist. Room tariffs and guest calculations are deterministic.

---

## **5. Application Modules & User Workflow**

### **5.1 Page 1: Login / Sign In (`login.html`)**
* Staff authentication with email and password.
* Seamless switching between **Sign In** and **Staff Registration**.
* Includes an **Instant Demo Login** button pre-filled with credentials (`manager@grandazure.com` / `Admin@123`) for effortless evaluation.
* Integrates with `firebase.auth().signInWithEmailAndPassword()`.

### **5.2 Page 2: Customer Application Form (`guest-form.html`)**
* Contains the five required fields:
  1. `Name` (Full Name)
  2. `PhoneNo` (Phone Number)
  3. `DOB` (Date of Birth)
  4. `Email` (Email Address)
  5. `Address` (Permanent Residential Address)
* Additional hotel stay fields:
  - Room Category selector (Deluxe Ocean Suite, Presidential Suite, Executive Suite, etc.)
  - Check-In & Check-Out Date picker
  - Number of Guests selector
  - ID Proof Type & ID Document Number
  - Special Requests & Dietary Preferences
* **Live Application Summary Card:** Updates price and duration calculations in real time as the user selects dates and rooms.
* **Auto-Fill Sample Data:** 1-click button to pre-populate valid sample customer information.

### **5.3 Firebase Customer Database & Dummy Data (`customers.html`)**
* **Requirement 5 Implementation:**
  - One-click **"Seed Dummy Data to Firebase"** button that commits 8+ realistic customer records into Firebase Firestore.
  - Interactive table rendering all customer records fetched directly from Firestore.
  - Multi-criteria real-time search (by Name, Phone, Email, or Address).
  - Status filters (`Checked-In`, `Reserved`, `Checked-Out`) and Room Category filters.
  - Full Customer Profile Modal displaying complete address, ID document, and concierge notes.
  - **Export to CSV** utility for hotel administrative records.

---

## **6. Predefined Dummy Customer Dataset**

The following dummy customer records are included in `dummy-data.js` and synced to Firebase:

| ID | Name | Phone Number | DOB | Email Address | Address | Room Type | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GUEST-1001` | Alexander Wright | +1 (555) 234-5678 | 1988-06-14 | alexander.wright@luxurymail.com | 742 Evergreen Terrace, Suite 4B, Seattle, WA, USA | Presidential Suite | Checked-In |
| `GUEST-1002` | Elena Rostova | +44 20 7946 0912 | 1994-03-22 | elena.rostova@traveler.co.uk | 18 Kensington Palace Gardens, London, UK | Deluxe Ocean Suite | Reserved |
| `GUEST-1003` | Rajesh K. Sharma | +91 98201 45890 | 1982-11-05 | rajesh.sharma@mumbaiholdings.in | Altamount Towers, Altamount Rd, Mumbai, India | Executive Business Suite | Checked-In |
| `GUEST-1004` | Sophia Martinez | +1 (305) 891-2309 | 1996-08-30 | sophia.martinez@miamitech.io | 350 Ocean Drive, Apt 14A, Miami Beach, FL, USA | Deluxe King Room | Reserved |
| `GUEST-1005` | Dr. Marcus Chen | +65 6789 2341 | 1975-12-19 | dr.mchen@singhealth.org.sg | 50 Orchard Boulevard, #18-02, Singapore | Royal Garden Penthouse | Checked-In |
| `GUEST-1006` | Amina Al-Mansoor | +971 50 123 4567 | 1990-04-12 | amina.almansoor@dubaiinvest.ae | Villa 42, Jumeirah Beach Road, Dubai, UAE | Presidential Suite | Reserved |
| `GUEST-1007` | Jean-Luc Moreau | +33 1 42 68 55 00 | 1985-09-03 | jeanluc.moreau@parislux.fr | 12 Avenue Montaigne, 75008 Paris, France | Deluxe Ocean Suite | Checked-Out |
| `GUEST-1008` | Carlos Gomez | +52 55 5342 8190 | 1991-01-27 | carlos.gomez@cdmxdesign.com | Paseo de la Reforma 222, CDMX, Mexico | Standard Luxury Room | Checked-Out |

---

## **7. Firebase Cloud Firestore Security Rules**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /customers/{customerId} {
      // Allow read operations
      allow read: if true;
      
      // Enforce mandatory customer application fields
      allow create, update: if request.resource.data.name is string &&
                               request.resource.data.name.size() > 0 &&
                               request.resource.data.phoneNo is string &&
                               request.resource.data.dob is string &&
                               request.resource.data.email is string &&
                               request.resource.data.address is string;
                               
      // Allow deletion by authorized staff
      allow delete: if request.auth != null;
    }
  }
}
```

---

## **8. Software Testing & Verification**

| Test ID | Module | Scenario / Test Input | Expected Behavior | Actual Result | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Login | Valid manager credentials | Session authenticated, redirected to guest form | Redirected smoothly | **PASS** |
| **TC-02** | Login | Invalid password input | Authentication rejected, error toast shown | Error toast appeared | **PASS** |
| **TC-03** | Form | Blank mandatory field (`Name` or `PhoneNo` or `DOB` or `Email` or `Address`) | Browser halts form submission and focuses on invalid input | Validation triggered | **PASS** |
| **TC-04** | Form | Departure date earlier than arrival date | Rejects submission: Check-out must follow check-in | Rejected with warning | **PASS** |
| **TC-05** | Form | Complete valid guest application submission | Pushes record to Firebase Firestore collection `customers` | Saved with unique doc ID | **PASS** |
| **TC-06** | Database | Click "Seed Dummy Data to Firebase" | Commits 8 sample records to Firestore | All 8 records populated | **PASS** |
| **TC-07** | Database | Real-time Search by Name / Email | Table filters records dynamically matching query | Instant filtering | **PASS** |
| **TC-08** | Database | Export CSV | Generates downloadable `.csv` file containing all guest fields | CSV downloaded | **PASS** |

---

## **9. Conclusion & Future Enhancements**

The **Hotel Guest Management System** meets all specified academic and technical requirements. The system provides a polished, responsive user experience for hotel staff, validates customer data, synchronizes in real time with Google Firebase Cloud Firestore, and maintains an extensible architecture.

### **Future Enhancements:**
1. **Payment Gateway Integration:** Payment settlement via Stripe or Razorpay.
2. **Automated SMS & Email Confirmations:** Real-time SMS notifications via Twilio API.
3. **QR Code Room Access:** Digital check-in key generation sent directly to the guest's mobile phone.

---

## **10. References**

1. Silberschatz, A., Korth, H. F., & Sudarshan, S. (2020). *Database System Concepts* (7th ed.). McGraw-Hill Education.
2. Elmasri, R., & Navathe, S. B. (2015). *Fundamentals of Database Systems* (7th ed.). Pearson.
3. Google Firebase Documentation (2026). *Cloud Firestore Getting Started & Security Rules Reference*.
4. MDN Web Docs (2026). *HTML5 Form Validation API and Constraint Validation*.
