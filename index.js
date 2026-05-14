
// leer parametros de entrada
const [, , method, endpoint, ...args] = process.argv;

const urlBAse = "https://fakestoreapi.com";

if(method == null && endpoint == null ){
  console.log("Parametros invalidos");
  process.exit(0);
}

// decodificar parametros 
console.log(`El metodo es : ${method}`);
console.log(`El endpoint es : ${endpoint}`);
console.log(`Los args  son  : ${args}`);

const partes = endpoint.split("/");
// const recurso = partes[0];
// const id = partes[1];
const [recurso, id] = partes

  //metodo GET proveniente de fakestoreapi
  // fetch('https://fakestoreapi.com/products/1')
  // .then(response => response.json())
  // .then(data => console.log(data));

 async function productosGet(recurso , id){
       try{   
         let url = urlBAse + "/" + recurso ;
         if(id != null ){
             url = url + "/" + id;
         }
         console.log("URL " + url);
         const  response = await fetch(url);
         const  data = await response.json();
         console.log(data);
       }catch(error){
            console.log(error)
       }   
  } 

//metodo POST proveniente de fakestoreapi  
//  const product = { title: 'New Product', price: 29.99 };
// fetch('https://fakestoreapi.com/products', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify(product)
// })
//   .then(response => response.json())
//   .then(data => console.log(data));

// npm run start POST products T-Shirt-Rex 300 remeras
 async function productosPost(recurso , args ){
       try{   
         let url = urlBAse + "/" + recurso ;
         const [titulo , precio, categoria] = args;
         
         console.log(`el titulo es : ${titulo} y el precio es ${precio} y la categoria es ${categoria}`); 
         const producto = {title: titulo , price: precio , category: categoria }
         
        // console.log("URL " + url);
         const  response = await fetch(url, {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify(producto)});

         const  data = await response.json();
         console.log(data);
       }catch(error){
            console.log(error)
       }   
  } 

// //metodo DELETE proveniente de fakestoreapi  
//   fetch('https://fakestoreapi.com/products/1', {
//   method: 'DELETE'
// })
//   .then(response => response.json())
//   .then(data => console.log(data));

  //  npm run start DELETE products/7
 async function productosDelete(recurso , id ){
       
       try{   
         let url = urlBAse + "/" + recurso ;
         if(id != null ){
             url = url + "/" + id;
         }
         console.log("URL " + url);
         const  response = await fetch(url , {  method: 'DELETE'});
         const  data = await response.json();
         console.log(data);
       }catch(error){
            console.log(error)
       }   
  } 
  

// de acuerdo al comando realizar la llamada  api
// (GET, POST, PUT, DELETE);
// method = method.toUpperCase();
// promesa
// funcion asincronica que llama  al promesa
// llamadaa funcion asincronica

switch (method) {    
  case "GET":
    console.log(`el recurso es : ${recurso} y el id es ${id}`);
    productosGet(recurso, id);
    console.log("GET...");
    break;
  case "POST":
    productosPost(recurso,args);
    console.log("POST...");
    break;
  case "PUT":
    console.log("PUT...");
    break;
  case "DELETE":
    productosDelete(recurso,id);
    console.log("DELETE...");
    break;
  default:
    console.log("Method not allowed");
}

