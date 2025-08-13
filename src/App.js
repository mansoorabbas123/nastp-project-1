import {useState} from 'react';
import './App.css';
import { Navbar } from './components/common/Navbar';
import RegistrationForm from './components/RegistrationForm';
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom';
import {AboutPage, ContactPage, HomePage, ProductPage, ServicesPage} from './pages';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Layout } from './components/Layout';
import CartContext from './contex/CartContext';
import CartScreen from './pages/CartPage';


function App() {
  return   (
    <CartContext>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path='/services' element={<ServicesPage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/products' element={<ProductPage />} />
            <Route path='/product/:id' element={<ProductDetailPage />} />
            <Route path='/cart' element={<CartScreen />} />
            <Route path='/*' element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartContext>
    )

}

export default App;






// function Layout({children}) {
//   return <div>
//      <Navbar />
//      {children}
//      <Footer />
//   </div>
// }


// function Footer() {
//   return <div> Footer </div>
// }

// function HomePage(){
//   return <Layout>
//     <h2>Home Page</h2>
//   </Layout>
// }

// function AboutPage(){
//   return <Layout>
//     <h2>About Page</h2>
//   </Layout>
// }

// function ContactPage(){
//   return <Layout>
//     <h2>Contact Page</h2>
//   </Layout>
// }

// function ServicesPage(){
//   return <Layout>
//     <h2>Services Page</h2>
//   </Layout>
// }

// function App() {
//   return   (
//     <BrowserRouter>
//       <Routes>
//         <Route path='/' element={<HomePage />} />
//         <Route path='/services' element={<ServicesPage />} />
//         <Route path='/about' element={<AboutPage />} />
//         <Route path='/contact' element={<ContactPage />} />
//       </Routes>
//     </BrowserRouter>
//     )

// }

// export default App;








// function HomePage(){
//   return <div>
//     <h2>Home Page</h2>
//   </div>
// }

// function AboutPage(){
//   return <div>
//     <h2>About Page</h2>
//   </div>
// }

// function ContactPage(){
//   return <div>
//     <h2>Contact Page</h2>
//   </div>
// }

// function ServicesPage(){
//   return <div>
//         <Navbar />
//     <h2>Services Page</h2>
//   </div>
// }

// function App() {
//   return   (
//     <BrowserRouter>
//       <Routes>
//         <Route path='/' element={<HomePage />} />
//         <Route path='/services' element={<ServicesPage />} />
//         <Route path='/about' element={<AboutPage />} />
//         <Route path='/contact' element={<ContactPage />} />
//       </Routes>
//     </BrowserRouter>
//     )

// }

// export default App;


















// // Comment.js
// function Comment({ name, message, children }) {
//   return (
//     <div className="card mb-3">
//       <div className="card-body">
//         <h5 className="card-title">{name}</h5>
//         <p className="card-text">{message}</p>
//         {children && <small className="text-muted">{children}</small>}
//       </div>
//     </div>
//   );
// }

// // CommentBox Component
// function CommentBox() {
//   const [comments, setComments] = useState([]);
//   const [form, setForm] = useState({ name: '', message: '' });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.message) return;

//     setComments((prev) => [...prev, form]);
//     setForm({ name: '', message: '' });
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow p-4 mb-4">
//         <h2 className="mb-4">Leave a Comment</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Name</label>
//             <input
//               name="name"
//               className="form-control"
//               placeholder="Your name"
//               value={form.name}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Comment</label>
//             <textarea
//               name="message"
//               className="form-control"
//               placeholder="Your comment"
//               value={form.message}
//               onChange={handleChange}
//               rows="3"
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary">Submit</button>
//         </form>
//       </div>

//       <hr />

//       <h4>Recent Comments</h4>
//       {comments.length === 0 && <p className="text-muted">No comments yet.</p>}
//       {comments.map((c, index) => (
//         <Comment key={index} name={c.name} message={c.message}>
//           🕒 Posted just now
//         </Comment>
//       ))}
//     </div>
//   );
// }

// const App = () => {
//   const [userInfo, setUserInfo] = useState({
//     name: "",
//     age: null,
//   });
//   const [showData, setShowDate] = useState(false);

//   // console.log("userInfo:", userInfo);

//   const submitHandler = (e) =>{
//     e.preventDefault();
//     setShowDate(true);
//     console.log("Form submitted with data:", userInfo);
//    } 

//   const onChangeHandler = (e) => {
//     //  console.log("target::", e.target);
//      setUserInfo({
//       ...userInfo,
//       [e.target.name] : e.target.value,
//      })
//   };

//   return (<div>
//    <form onSubmit={submitHandler}>

//     {/* name field  */}
//     <label htmlFor="name">Name</label>
//     <input type="text" id='name' name='name'  onChange={onChangeHandler} />

//     {/* age field  */}
//     <label htmlFor="age">Age</label>
//     <input type="number" id='age' name='age' onChange={onChangeHandler} />
//     <input type='submit' value="Submit" />
//     {/* <button onClick={() => {}}>Submit</button> */}
//    </form>
//   {showData && <><p>name: {userInfo.name}</p>
//                     <p>age: {userInfo.age}</p></>}
//   </div>);
// }

// export default App;



// const App = () => {
//   const [data, setData] = useState("");
//   const [showData, setShowDate] = useState(false);
//   // const data = "";

//   const submitHandler = (e) =>{
//     e.preventDefault();
//     if(data.length === 0){
//       return null
//     }
//     setShowDate(true);
//     console.log("Form submitted with data:", data);
//    } 

//   return (<div>
//    <form onSubmit={submitHandler}>
//     <label htmlFor="txt">Input</label>
//     <input type="text" id='txt' onChange={(e) => setData(e.target.value)} />
//     <input type='submit' value="Submit" />
//     {/* <button onClick={() => {}}>Submit</button> */}
//    </form>
//   {showData && <p>{data}</p>}
//   </div>);
// }

// export default App;







// const App = () => {
  
// const clickHandler = (message)=> alert(message);

//   return (<div>
//       <button onClick={() => alert("triggered")}> Click me</button>

//   {/* <button onClick={clickHandler}> Click me</button> */}
//   {/* <button onClick={() => clickHandler("Button clicked!")}> Click me</button> */}
//   {/* <button onClick={(event) => console.log(event)}> Click me</button> */}

//   </div>);
// }

// export default App;








// const App = () => {
//   const a = 10;

//   return (<div>
//     <h1>App Component</h1>
//     <ComponentA a={a} />
//     <ComponentB />
//   </div>);
// }

// export default App;



// function ComponentA(props) {
//   return <div>
//         <h2>Component A</h2>
//         <ComponentC a={props.a} />
//   </div>
// }



// function ComponentB() {
//   return <div>
//         <h2>Component B</h2>
//   </div>
// }

// function ComponentC(props) {

//   return <div>
//         <h2>Component c</h2>
//         <p>data: {props.a}</p>
//   </div>
// }











// const App = () => {
//   const a = 10;

//   return (<div style={{ color: "red" }} className="App">
//     <Navbar />
//     <footer>Footer</footer>
//   </div>);
// }

// export default App;