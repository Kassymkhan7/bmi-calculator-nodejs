# Assignment 1: Server-Side Programming Fundamentals with Node.js — BMI Calculator

**Student Name:** Galymbekuly Kassymkhan

**Group:** SE-2508

## Objective

The objective of this assignment is to learn the fundamentals of server-side programming with Node.js and Express.js by building a Body Mass Index (BMI) calculator web service. The application handles HTTP `GET` and `POST` requests, parses form submissions using middleware, validates user input on the server side, calculates BMI, and displays color-coded health category results on the web page.

## Project Structure

```
bmi-calculator-nodejs/
├── public/
│   └── styles.css       # Styling for layout, form inputs, and color-coded BMI result cards
├── utils/
│   └── bmi.js           # Input validation and BMI calculation logic
├── screenshots/         # Screenshots documenting each implementation step
├── app.js               # Express server setup, middleware, routing, and HTML rendering
├── package.json         # Project metadata and dependencies
└── README.md            # Project report and documentation

```

## Step-by-Step Implementation & Screenshots

### Step 1: Project Initialization and Installing Express

Created the project directory `bmi-calculator-nodejs`, initialized `package.json` using `npm init -y`, and installed the `express` framework via `npm install express`.

### Step 2: BMI Calculation and Server-Side Validation (`utils/bmi.js`)

Implemented modular helper functions in `utils/bmi.js`:

* `validateBmiInputs`: Ensures that both `weight` (kg) and `height` (cm) are provided, are valid finite numbers (`Number.isFinite`), and are strictly greater than `0`.

* `calculateBmi`: Converts height from centimeters to meters ($\text{height}_{\text{m}} = \frac{\text{height}_{\text{cm}}}{100}$), computes $\text{BMI} = \frac{\text{weight}}{\text{height}_{\text{m}}^2}$, and classifies the result into **Underweight** ($\text{BMI} < 18.5$), **Normal weight** ($18.5 \le \text{BMI} < 24.9$), **Overweight** ($25 \le \text{BMI} < 29.9$), or **Obese** ($\text{BMI} \ge 30$).

### Step 3: Express Server, Middleware, and Routing (`app.js`)

Configured an Express server listening on port `3000`:

* Enabled `express.urlencoded({ extended: true })` middleware to parse incoming form data into `req.body`.

* Served static CSS files from the `public/` folder via `express.static`.

* Implemented `GET /` to render the BMI input form.

* Implemented `POST /calculate-bmi` to validate inputs (returning HTTP `400` with an error alert if invalid) and render the calculated BMI and category directly on the page.

### Step 4: User Interface and Color-Coded Styling (`public/styles.css`)

Designed a clean, responsive form layout and added visual feedback using color-coded result cards:

* **Blue:** Underweight

* **Green:** Normal weight

* **Yellow:** Overweight

* **Red:** Obese

Added client-side validation to alert users immediately if non-positive or invalid values are entered.

#### Normal Weight Result Example

![alt text](https://github.com/Kassymkhan7/bmi-calculator-nodejs/blob/main/screenshots/normal.png "Normal Weight Result Example")

#### Overweight / Obese Result Example

![alt text](https://github.com/Kassymkhan7/bmi-calculator-nodejs/blob/main/screenshots/overweight.png "Overweight Result Example")

![alt text](https://github.com/Kassymkhan7/bmi-calculator-nodejs/blob/main/screenshots/obese.png "Obese Result Example")

#### Input Validation Error Example
    
![alt text](https://github.com/Kassymkhan7/bmi-calculator-nodejs/blob/main/screenshots/error.png "Input Validation Error Example")

## Summary & Final Reflection

During this assignment, I built a functional server-side BMI Calculator application using Node.js and Express.js. I practiced structuring a Node.js project into modular files, configuring middleware to handle URL-encoded form data, implementing both client-side and server-side input validation, and dynamically rendering HTML responses with HTTP status codes. Testing edge cases (such as zero, negative values, and boundary BMI categories) reinforced the importance of validating data on the server rather than relying solely on browser checks.
