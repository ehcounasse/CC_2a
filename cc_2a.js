// Coding Challange 2a

// Declare a variable for the product name
const productName = "Bob's Basketballs"

// Declare variable for numbers

// Sets cost to make per basketball to $6.99
let costPerUnit = 6.99;
// Sets the base price the customers pay for the basektball $14.99
let basePrice = 14.99;
// Sets the discount rate to 10%
let discountRate = .1;
// Sets the tax rate to 6%
let salesTaxRate = .06;
// Sets the fixed monthly costs to $1,150
let fixedMonthlyCost = 1150;

// Calculate pricing and profit metrics

// Calculates the price of a basketball when using the discount
const discountedPrice = basePrice * (1 - discountRate)
// Calulates the final price of a basketball with discount and sales tax
const finalPriceWithTax = discountedPrice * (1 + salesTaxRate)
// Calculates the profit from each basketball sold
const profitPerUnit = finalPriceWithTax - costPerUnit
// Calculates how many units needed to sell for the company to breakeven
const breakEvenUnits = Math.ceil(fixedMonthlyCost / profitPerUnit)
// Calculates if the business profits every time a unit is sold
const isProfitablePerUnit = profitPerUnit > 0 

// Print to console
console.log('Product Name:', productName) 
console.log('Discounted Price Before Tax:', discountedPrice.toFixed(2))
console.log('Final Price With Tax:', finalPriceWithTax.toFixed(2))
console.log('Profit Per Unit:', profitPerUnit.toFixed(2))
console.log('Break Even Units:', breakEvenUnits)
console.log('Per-Unit Profitability:', isProfitablePerUnit)