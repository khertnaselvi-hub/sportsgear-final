/* localStorage-backed state helpers. */
window.SGStore = (() => {
  const KEY="sportgear_state_v1";
  const defaults=()=>({cart:[],wishlist:[],users:[],currentUser:null,orders:[],addresses:[]});
  const load=()=>{try{return {...defaults(),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return defaults()}};
  let state=load();
  const save=()=>{localStorage.setItem(KEY,JSON.stringify(state));window.dispatchEvent(new CustomEvent("sg:change",{detail:state}));};
  const get=()=>state;
  const productById=id=>window.SportGearData.products.find(p=>p.id===id);
  const addCart=(id,size="One Size",qty=1)=>{const item=state.cart.find(x=>x.id===id&&x.size===size);if(item)item.qty+=qty;else state.cart.push({id,size,qty});save()};
  const setQty=(id,size,qty)=>{const item=state.cart.find(x=>x.id===id&&x.size===size);if(item){item.qty=Math.max(1,qty);save()}};
  const removeCart=(id,size)=>{state.cart=state.cart.filter(x=>!(x.id===id&&x.size===size));save()};
  const toggleWish=id=>{state.wishlist=state.wishlist.includes(id)?state.wishlist.filter(x=>x!==id):[...state.wishlist,id];save();return state.wishlist.includes(id)};
  const addAddress=address=>{state.addresses.push({...address,id:"ad"+Date.now()});save()};
  const deleteAddress=id=>{state.addresses=state.addresses.filter(a=>a.id!==id);save()};
  const register=(name,email,password)=>{email=email.toLowerCase().trim();if(state.users.some(u=>u.email===email))throw Error("An account with this email already exists.");const user={id:"u"+Date.now(),name,email,password};state.users.push(user);state.currentUser={id:user.id,name,email};save();return state.currentUser};
  const login=(email,password)=>{const user=state.users.find(u=>u.email===email.toLowerCase().trim()&&u.password===password);if(!user)throw Error("Email or password is incorrect.");state.currentUser={id:user.id,name:user.name,email:user.email};save();return state.currentUser};
  const logout=()=>{state.currentUser=null;save()};
  const placeOrder=(address,payment)=>{const items=state.cart.map(x=>({...x,product:productById(x.id)}));const subtotal=items.reduce((s,x)=>s+x.product.price*x.qty,0);const shipping=subtotal>=1999?0:99;const tax=Math.round(subtotal*.05);const order={id:"SG"+Date.now().toString().slice(-8),date:new Date().toISOString(),items,address,payment,subtotal,shipping,tax,total:subtotal+shipping+tax,status:"Confirmed"};state.orders.unshift(order);state.cart=[];if(state.currentUser&&!state.addresses.some(a=>a.line1===address.line1&&a.pincode===address.pincode))state.addresses.push({...address,id:"ad"+Date.now()});save();return order};
  return {get,save,productById,addCart,setQty,removeCart,toggleWish,addAddress,deleteAddress,register,login,logout,placeOrder};
})();
