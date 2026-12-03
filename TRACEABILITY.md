# Test Traceability Matrix

## Project

Playwright + TypeScript API and UI Automation Framework

## Swagger Petstore API

### Base URL

https://petstore.swagger.io/v2

### Scope

Pet APIs: 8
Store APIs: 4
User APIs: 7

Petstore Automated Operations: 19

| Case ID | Method | Endpoint | Operation ID | Test File |
|----------|----------|----------|----------|----------|
| PET-01 | POST | /pet | addPet | pet.spec.ts |
| PET-02 | PUT | /pet | updatePet | pet.spec.ts |
| PET-03 | GET | /pet/findByStatus | findPetsByStatus | pet.spec.ts |
| PET-04 | GET | /pet/findByTags | findPetsByTags | pet.spec.ts |
| PET-05 | GET | /pet/{petId} | getPetById | pet.spec.ts |
| PET-06 | POST | /pet/{petId} | updatePetWithForm | pet.spec.ts |
| PET-07 | DELETE | /pet/{petId} | deletePet | pet.spec.ts |
| PET-08 | POST | /pet/{petId}/uploadImage | uploadFile | pet.spec.ts |
| STORE-01 | GET | /store/inventory | getInventory | store.spec.ts |
| STORE-02 | POST | /store/order | placeOrder | store.spec.ts |
| STORE-03 | GET | /store/order/{orderId} | getOrderById | store.spec.ts |
| STORE-04 | DELETE | /store/order/{orderId} | deleteOrder | store.spec.ts |
| USER-01 | POST | /user | createUser | user.spec.ts |
| USER-02 | POST | /user/createWithList | createUsersWithList | user.spec.ts |
| USER-03 | GET | /user/{username} | getUserByName | user.spec.ts |
| USER-04 | PUT | /user/{username} | updateUser | user.spec.ts |
| USER-05 | DELETE | /user/{username} | deleteUser | user.spec.ts |
| USER-06 | GET | /user/login | loginUser | user.spec.ts |
| USER-07 | GET | /user/logout | logoutUser | user.spec.ts |

## Excluded Operation

Swagger Petstore exposes 20 operations.

Excluded from this assignment:

POST /user/createWithArray

Reason:
Assignment requires exactly 19 automated test cases.

## Automation Exercise QA APIs

### Base URL

https://automationexercise.com/api

### Scope

| Case ID | Method | Endpoint | Expected Response |
|----------|----------|----------|----------|
| QA-API-01 | GET | /productsList | 200, products list |
| QA-API-02 | POST | /productsList | 405, method not supported |
| QA-API-03 | GET | /brandsList | 200, brands list |
| QA-API-04 | PUT | /brandsList | 405, method not supported |
| QA-API-05 | POST | /searchProduct | 200, searched products |
| QA-API-06 | POST | /searchProduct without parameter | 400, missing parameter |
| QA-API-07 | POST | /verifyLogin | 200, user exists |
| QA-API-08 | POST | /verifyLogin without email | 400, missing parameter |
| QA-API-09 | DELETE | /verifyLogin | 405, method not supported |
| QA-API-10 | POST | /verifyLogin invalid details | 404, user not found |
| QA-API-11 | POST | /createAccount | 201, user created |
| QA-API-12 | DELETE | /deleteAccount | 200, account deleted |
| QA-API-13 | PUT | /updateAccount | 200, user updated |
| QA-API-14 | GET | /getUserDetailByEmail | 200, user detail |

Automation Exercise API Automated Operations: 14

Test file: `tests/api/qa-exercise/qa-exercise.spec.ts`

## Automation Exercise UI

Automation Exercise UI Automated Cases: 26

Test file: `tests/ui/automation-exercise.spec.ts`

The UI suite covers registration, login, logout, existing account, contact form, products, search, subscription, cart, checkout, payment, invoice, categories, brands, reviews, recommended products, addresses, and scroll behavior.

## Overall Scope

| Area | Test Cases |
|---|---:|
| Swagger Petstore APIs | 19 |
| Automation Exercise QA APIs | 14 |
| Automation Exercise UI | 26 |
| **Total** | **59** |