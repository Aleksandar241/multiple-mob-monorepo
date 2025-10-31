# How to Integrate `@repo/notifications`

Follow these steps to integrate the security library into your project.

---

## 1. Install the Library

Add the library to your project:

```bash
pnpm add "@repo/notifications@workspace:*"
```

---

## 2. Install Peer Dependencies

Install all peer dependencies required by the package

## 3. Android Permissions

Add the following permission to your app.json:

```bash
 "android": {
      "permissions": ["POST_NOTIFICATIONS"]
    }
```

## 4. Add following to Podfile 

```bash
 setup_permissions([
  'Notifications',
])
```

## 4. Add following to Plugins 
"plugins": [
    "@notifee/react-native"
  ]

