# How to Integrate `@repo/security`

Follow these steps to integrate the security library into your project.

---

## 1. Install the Library

Add the library to your project:

```bash
pnpm add "@repo/security@workspace:*"
```

---

## 2. Install Peer Dependencies

Install all peer dependencies required by the package

## 3. Android Permissions

Add the following permission to your app.json:

```bash
 "android": {
      "permissions": ["READ_MEDIA_IMAGES"]
    }
```

## 4. Add SECURITY_ACTIVATED (boolean) to .env file

```bash
    SECURITY_ACTIVATED = true
```
