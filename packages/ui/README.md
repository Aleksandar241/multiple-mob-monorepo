# How to Integrate `@repo/ui`

Follow these steps to integrate the security library into your project.

---

## 1. Install the Library

Add the library to your project:

```bash
pnpm add "@repo/ui@workspace:*"
```

---

## 2. Install Peer Dependencies

Install all peer dependencies required by the package

## 3. Android Permissions

Add the following to your babel.config.js:

```bash
 plugins: [
      [
        'react-native-unistyles/plugin',
        {
          root: 'app',
        },
      ],
    ],
```

## 4. Add SECURITY_ACTIVATED (boolean) to .env file

```bash
    SECURITY_ACTIVATED = true
```
