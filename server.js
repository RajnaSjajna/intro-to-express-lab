const express = require("express")
const app = express()

//----------------1 - greeting----------------

app.get("/greetings/:username", (req, res)=> {
  res.send(`Hello there, ${req.params.username}`)
})

//----------------2 - roll dice----------------

//In class Answer

app.get("/roll/:limit", (req,res)=> {
  const limit = req.params.limit
  if (!Number.isInteger(parseInt(limit))){
    res.send("You must specify a number")
  } else {
    const random = Math.floor(Math.random()* parseInt(limit))
    res.send(`You rolled a ${random}`)
  }
})

// Alternate Answer

app.get('/roll/:number', (req, res) => {
  const num = parseInt(req.params.number)
  if (num) {
      let random = Math.floor(Math.random() * num);
      res.send(`the number you rolled is ${random}`);
  } else {
      res.send('You must specify a number.')
  }
})

//------------3 - Collectibles---------------- 

const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

app.get("/collectibles/:index", (req, res)=> {
  const index = req.params.index
  if (isNaN(index)|| index < 0 || index >= collectibles.length) {
    res.send("This item is not yet in stock. Check back soon!")
  } else {
    const item = collectibles[index]
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`)
  }
})

//----------------4 - Filter Shoes----------------

// Answer from Class
const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];

app.get('/shoes',(req,res)=>{
  let filtered = shoes;
  const {'min-price':minPrice, "max-price":maxPrice, type}=req.query
  if(minPrice){
      filtered= filtered.filter(shoe=>shoe.price>=Number(minPrice))
  }
  if(maxPrice){
      filtered= filtered.filter(shoe=>shoe.price <= Number(maxPrice))
  }
  if(type){
      filtered=filtered.filter(shoe=> shoe.type===type)
  }

  const list = filtered.map(shoe =>{
      return `
          <li>${shoe.name}: ${shoe.type} is ${shoe.price}$
      `
  })
  if(filtered.length === 0) {

      res.send('<h1>No shoes like that</h1>')
  }else{
      res.send(`<ul>${list}</ul>`)
  }
})

// Alternate Answer
app.get('/shoes', (req, res) => {
  const shoes = [
    { name: 'Birkenstocks', price: 50, type: 'sandal' },
    { name: 'Air Jordans', price: 500, type: 'sneaker' },
    { name: 'Air Mahomeses', price: 501, type: 'sneaker' },
    { name: 'Utility Boots', price: 20, type: 'boot' },
    { name: 'Velcro Sandals', price: 15, type: 'sandal' },
    { name: 'Jet Boots', price: 1000, type: 'boot' },
    { name: 'Fifty-Inch Heels', price: 175, type: 'heel' }
  ];

  const results = [];

  shoes.forEach((shoe) => {
    if (
      !(req.query['max-price'] && shoe.price > req.query['max-price']) &&
      !(req.query['min-price'] && shoe.price < req.query['min-price']) &&
      !(req.query['type'] && shoe.type !== req.query['type'])
    ) {
        results.push(shoe);
      }
  });
  res.send(results);
});

app.listen(3000, ()=> {
  console.log("app running")
})

