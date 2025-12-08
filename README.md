# Playwright End-to-End Framework for WMATA

Automated end-to-end testing framework for the **WMATA website** using [Playwright](https://playwright.dev/). Designed for maintainable, scalable, and reliable browser tests.

---

## Features

- Cross-browser testing: Chromium, Firefox, WebKit  
- Page Object Model (POM) structure  
- Functional and regression tests  
- Headless and headed execution  
- Detailed logging and HTML reports  
- CI/CD ready

---

## Setup

1. Clone the repository:

```bash
git clone https://github.com/MarwanSultan/playwright_end_to_end_framework_wmata.git
cd playwright_end_to_end_framework_wmata

## Install dependecies
```
npm install

npx playwright install

## Run all tests

npx playwright test

## Generate and view test reports
npx playwright show-report
