# Page snapshot

```yaml
- generic [ref=e5]:
  - generic [ref=e6]:
    - heading "Sign in to your account" [level=2] [ref=e7]
    - paragraph [ref=e8]:
      - text: Or
      - link "create a new account" [ref=e9] [cursor=pointer]:
        - /url: /register
  - generic [ref=e10]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13]: Email address
        - textbox "Email address" [ref=e14]:
          - /placeholder: Email address (admin@test.com)
        - paragraph [ref=e15]: Email is required
      - generic [ref=e16]:
        - generic [ref=e17]: Password
        - textbox "Password" [ref=e18]:
          - /placeholder: Password (pass1234)
    - link "Forgot your password?" [ref=e21] [cursor=pointer]:
      - /url: /forgot-password
    - button "Sign in" [disabled] [ref=e23]
```