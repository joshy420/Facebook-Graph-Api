# Facebook Graph API 

## 📌 Project Overview

This project demonstrates how to use the **Facebook Graph API** with **Facebook Login (Quickstart)** to authenticate users using **OAuth 2.0** and retrieve basic profile information. The application is built for **academic and presentation purposes** and showcases real-world API integration.

---

## 🎯 Project Objectives

* Implement **Facebook Login** using OAuth 2.0
* Use **Facebook Graph API** to fetch user data
* Display API data on a web interface
* Demonstrate API testing using **Postman**
* Apply proper **error handling** and **version control (GitHub)**

---

## 🧰 Technologies Used

* HTML5
* CSS3
* JavaScript
* Facebook JavaScript SDK
* Facebook Graph API
* OAuth 2.0 Authentication
* Postman (API testing)
* GitHub (version control)

---

## 📁 Project Structure

```
facebook-graph-api-quickstart/
│
├── index.html      # Main HTML file
├── style.css       # Formal UI styling
├── script.js       # OAuth 2.0 & Graph API logic
└── README.md       # Project documentation
```

---

## 🔐 Authentication Method

**OAuth 2.0 (Facebook Login)**

* Users authenticate via Facebook Login
* Facebook issues a **User Access Token**
* The token is used to access Graph API endpoints

---

## 🌐 Facebook Graph API Details

### Base URL

```
https://graph.facebook.com/
```

### Endpoint Used

```
/me
```

### Permissions (Scopes)

```
public_profile
email
```

### Sample JSON Response

```json
{
  "id": "123456789",
  "name": "Juan Dela Cruz",
  "email": "juan@email.com",
  "picture": {
    "data": {
      "url": "https://..."
    }
  }
}
```

---

## ▶️ How to Run the Project

1. Clone or download the repository
2. Open the project folder in **VS Code**
3. Run using **Live Server**
4. Open browser at:

```
http://localhost:5500/index.html
```

5. Click **Login with Facebook**

---

## 🧪 API Testing with Postman

The Facebook Graph API was tested independently using **Postman**.

### Steps:

1. Generate a **User Access Token** using Facebook Graph API Explorer
2. Open Postman
3. Method: **GET**
4. URL:

```
https://graph.facebook.com/me?fields=id,name,email
```

5. Authorization:

   * Type: Bearer Token
   * Token: (Paste generated access token)

### Expected Result:

A JSON response containing user profile information.

---

## ⚠️ Error Handling

The application handles common errors such as:

* Login cancellation
* Missing permissions
* Invalid or expired access tokens

Appropriate status messages are displayed to the user.

---

## 🧑‍🤝‍🧑 Group Member Contributions

| Member   | Contribution                     |
| -------- | -------------------------------- |
| Member 1 | OAuth 2.0 setup & Facebook Login |
| Member 2 | UI design & CSS styling          |
| Member 3 | Postman testing & documentation  |

---

## 📂 GitHub Version Control

* Repository hosted on GitHub
* Used **branches** for features (e.g., UI, login)
* Regular **commits** to track progress

---

## 📽️ Demo Video Coverage

The demo video includes:

* API testing in Postman
* Website login and functionality
* API request → response flow
* Error handling demonstration
* GitHub repository overview
* Explanation of each member’s contribution

---

## 🏁 Conclusion

This project successfully demonstrates the integration of the **Facebook Graph API** using **OAuth 2.0 authentication**, highlighting real-world API usage, security concepts, and collaborative development practices.

---

## 📎 References

* Facebook Developers Documentation
* Facebook Graph API Quickstart
* OAuth 2.0 Specification
