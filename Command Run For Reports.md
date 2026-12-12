For custom Report -->

npm run test:custom -- <<Path/File Name>> --project=chromium
Invoke-Item .\tta-report\history.html

For Allure Report -->

npm run test:allure -- <<Path/File Name>> --project=chromium
allure serve allure-results

Custom Report for Test Case -->

npx playwright test tests/08_CustomReporter/17_TTACart_CurtomReporter.spec.ts
open tta-report/index.html