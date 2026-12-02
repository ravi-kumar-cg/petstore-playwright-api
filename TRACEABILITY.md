# Swagger Petstore API Traceability Matrix

## Project

Playwright + TypeScript API Automation Framework

## Base URL

https://petstore.swagger.io/v2

## Scope

Pet APIs: 8
Store APIs: 4
User APIs: 7

Total Automated Operations: 19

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