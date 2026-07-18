const elememt=React.createElement("h1",{id:"first",className:"rahul",style:{backgroundColor:"blue",color:"pink"}},"Hello coder Army");
const elememt2=React.createElement("h2",{id:"second",className:"rahul",style:{backgroundColor:"blue",color:"pink"}},"maja ayya mujhe");
const div1=React.createElement('div',{},[elememt,elememt2]);
// ReactDOM.render(elememt,document.getElementById('root'));
// element:50 card pade hua hai
// sapse phele 50 card load hoga tab aage koi kaam hoga jab tak 50 cards loads ho raha hai tab tak koi button kaam nhi karega
// iss method me

// cdn:content delivery network

const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
// reactroot container:is method me agar koi dursa botton click kiya hai toh current task ruk jayega
// render previous children saaf naya data in
// Reactroot.render(elememt);
// Reactroot.render(elememt2);
Reactroot.render(div1);


// JSX HTML JAISE CODE LIKH SAKTE HAI
