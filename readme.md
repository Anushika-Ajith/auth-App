# 🔐 AuthApp

The **AuthApp** microfrontend handles authentication, authorization, and user session management in the host + plugin ecosystem. It provides login/logout flows, role assignment, and exposes authentication state to the host application for access control.

⚙️ Setup & Installation
-----------------------

### 1\. Clone the repository & switch to the host-app branch

* git clone https://github.com/Anushika-Ajith/auth-App.git
* cd auth-app-test-g
* git checkout auth-app

## 🏗️ Architecture Decisions

### 1. Microfrontend Architecture

* **Decision**: AuthApp is an independent microfrontend built with **React** and exposed via **Webpack Module Federation**.
* **Reasoning**: Decouples authentication logic from host and other remotes. Teams can update login UI or role logic independently.

### 2. Module Federation

* **Decision**: AuthApp exposes its components and metadata through `remoteEntry.js`.
* **Reasoning**: Host app dynamically loads AuthApp at runtime without rebuilds, enabling **version independence**.

### 3. Plugin Metadata

* **Decision**: AuthApp provides a `pluginMeta.ts` file describing available routes and required permissions.
* **Reasoning**: Host uses this registry to build routes dynamically and enforce access control.

### 4. State Management

* **Decision**: AuthApp manages its internal UI state (login form, errors) locally, but delegates **global auth state** (user, roles) to the host's Redux store.
* **Reasoning**: Keeps host in charge of session + role-based routing while allowing AuthApp to be reusable in isolation.

## 🔗 Communication Design

### 1. Host → AuthApp

* The host dynamically loads AuthApp as a remote module.
* It reads the plugin metadata provided by AuthApp and registers authentication routes (e.g., `/login`, `/logout`) into its routing system.

### 2. AuthApp → Host

* On successful login or logout, AuthApp updates the **host's global state** with user identity and roles.
* This information is then used by the host to control route accessibility across all loaded plugins.

### 3. Cross-Plugin Communication

* Other plugins (such as BookingApp or ReportApp) do not communicate with AuthApp directly.
* Instead, they rely on the **host's global state** to determine the current user and their role.
* This ensures **loose coupling** and allows AuthApp to be replaced or updated without breaking other plugins.

### 4. Access Control

* The host evaluates user roles against route permissions before rendering a plugin route.
* Users only see the pages and features they are authorized to access.

---

## 📦 Responsibilities of AuthApp

* Provide login and logout screens.
* Assign and manage user roles after login.
* Expose authentication metadata to the host for dynamic route registration.