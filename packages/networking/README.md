# How to Integrate `@repo/networking`

Follow these steps to integrate the security library into your project.

---

## 1. Install the Library

Add the library to your project:

```bash
pnpm add "@repo/networking@workspace:*"
```

---

## 2. Install Peer Dependencies

Install all peer dependencies required by the package

## 3. Android Permissions

Add the following plugin configuration to your app.json

```bash
 {
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "ios": {
            "networkInspector": false
          } 
        }
      ]
    ]
  }
}
```

## 4. Add EVN vars to .env file

```bash
    API_URL = 
    USE_SSL = 
    PUBLIC_KEY_HASHES_1 = 
    PUBLIC_KEY_HASHES_2 = 
```
