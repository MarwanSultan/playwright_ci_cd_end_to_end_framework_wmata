# Playwright End-to-End Framework for WMATA

Playwright CI/CD End-to-End Automation Framework (WMATA)
This framework provides scalable, maintainable, and secure end-to-end test automation for the WMATA website using Playwright. It supports cross-browser execution (Chromium, Firefox, WebKit) and integrates static application security testing (SAST) using SonarQube and GitHub Actions. Fully optimized for UI and API testing in a CI/CD pipeline, enabling continuous delivery of reliable and secure software.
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
```

## Install dependecies
npm install

npx playwright install

## Run all tests

npx playwright test

## Generate and view test reports
npx playwright show-report
