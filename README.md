# better-tailwindcss: #360

1. Clone this branch

  ```sh
  git clone --branch better-tailwindcss/#365 https://github.com/schoero/repro.git
  ```

2. Install dependencies:

  ```sh
  pnpm install
  ```

3. Run the linter with:

  ```sh
  pnpm lint
  ```

  See that ESLint loads correctly only `b-class` is reported while `a-class` is valid.
