
const express = require('express');


const app = express();
        
app.use(express.json());    
const randomNum=Math.floor(Math.random()*1000)


const pets = [
  { id: 1, name: "Tiger", type: "Dog", image: "https://www.bing.com/th/id/OIP.vs_d1C-7n4PoNv0GVlaVDwHaFj?w=212&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"
       },
  { id: 2, name: "Billu", type: "Cat", image: "https://www.bing.com/th/id/OIP.fNMHd9xIAw-sEMt4ffO4yAHaGp?w=208&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"
     },
     {id:3,name:"Titu", type: "Rabbit", image:"https://www.bing.com/th/id/OIP.KmS7BJYZIungbcHvs2A8QwAAAA?w=155&h=200&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"},
    {id:4, name:"Pheonix", type:"Parrot", image:"https://thf.bing.com/th/id/OIP.T0H2tOqR9C1gpK41UdDaQQHaLG?w=115&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"}
    ]

const petDetails = {
  1: {
    id: 1,
    name: "Tiger",
    type: "Dog",
    age: 2,
    breed: "German Shephard",
    fun_fact: "Incredibly intelligent dogs",
    image: "https://www.bing.com/th/id/OIP.vs_d1C-7n4PoNv0GVlaVDwHaFj?w=212&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"
    
  },
  2: {
    id: 2,
    name: "Billu",
    type: "Cat",
    age: 1,
    breed: "Persian",
    fun_fact: "Cats sleep 70% of their lives!",
    image: "https://www.bing.com/th/id/OIP.fNMHd9xIAw-sEMt4ffO4yAHaGp?w=208&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"
  },
   3: {
    id: 3,
    name: "Titu",
    type: "Rabbit",
    age: 2,
    breed: "American Rabbit",
    fun_fact: "They're masters of hearing",
    image: "https://www.bing.com/th/id/OIP.KmS7BJYZIungbcHvs2A8QwAAAA?w=155&h=200&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2"
  },
   4: {
    id: 4,
    name: "Pheonix",
    type: "Parrot",
    age: 3,
    breed: "American Rabbit",
    fun_fact: "THEY CAN MIMIC HUMAN SPEECH",
    image: "https://thf.bing.com/th/id/OIP.T0H2tOqR9C1gpK41UdDaQQHaLG?w=115&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  }

};

app.get('/pets', (req, res) => {
  res.json(pets)
})


app.get('/pets/:id', (request, response) =>{
        const petId = parseInt(request.params.id);
        const pet = petDetails[petId]
   
  if (pet) {
            response.json(
               pet
            )
        } else {
            response.status(404).json({
                status: 404,
                message: "not found"
            });
        }
})



 app.post('/adopt',(req,res)=>{
        const id=req.body.id
         const name=req.body.name
         const email=req.body.email
          const reason=req.body.reason
          
           address={
            id:id,
            name:name,
           email:email,
            reason:reason
           


           }



  res.json({
    adoption_id:randomNum,
    status: "pending_review",
    message: "Your adoption request has been received!"
  })
})



app.listen(3000, () => {
  console.log('Server Started');
})
