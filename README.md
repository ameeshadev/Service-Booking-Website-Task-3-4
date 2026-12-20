# Service Booking Form

## Project Description
This project is a Service Booking Form developed using HTML, CSS, and JavaScript. It allows users to select a service and submit a booking.

## Technologies Used
- HTML
- CSS
- JavaScript
- Visual Studio Code

## Steps to Run
1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser using Live Server.
4. Fill in the booking form and click Submit.

## Validation Testing
The booking form was tested with three cases:

| Test ID | Test Case | Result |
|---|---|---|
| T01 | Normal input | PASS |
| T02 | Missing or empty input | PASS |
| T03 | Constraint violation (past booking date) | PASS |

Detailed test results are available in `validation-template.csv`.

## Assumptions
- Users must enter all required details.
- Booking dates must be today or a future date.
- Sample service data is synthetic.

## Limitations
- This is a practice project.
- No real payment processing is included.
- Booking data is not stored in a live database.

## Author
Student Project
## Task 4 – Testing and Deployment

### Testing Performed
1. Mobile Responsiveness Testing
2. Keyboard Navigation Testing
3. Failed API Request Testing

### Evidence
- mobile-test.png
- keyboard-test.png
- failed-request.png

### Test Results
- Mobile testing: PASS (if verified)
- Keyboard testing: Record actual result
- Failed request testing: PASS (if error message appeared)

### Limitations
The project uses a local Flask API. The live GitHub Pages website cannot access the local API.
