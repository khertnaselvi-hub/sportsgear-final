/* SportGear demo catalogue. All products and prices are sample storefront data. */
window.SportGearData = (() => {
  const make = (id,name,category,subcategory,brand,sport,price,oldPrice,rating,sizes,mark,description) => ({id,name,category,subcategory,brand,sport,price,oldPrice,rating,sizes,mark,description,reviews:[
    {name:"Verified customer",rating:5,text:"Good quality and comfortable for regular use."},
    {name:"SportGear customer",rating:4,text:"Works well for training. Happy with the purchase."}
  ]});
  const products = [
    make("sg001","Stride Pro Running Shoes","Footwear","Running Shoes","PaceLab","Running",2799,3499,4.7,["UK 7","UK 8","UK 9","UK 10"],"RUN","Lightweight everyday running shoes with cushioned support and a breathable mesh upper."),
    make("sg002","Velocity Football Cleats","Footwear","Football Cleats","FieldCore","Football",3199,3999,4.6,["UK 7","UK 8","UK 9","UK 10"],"FC","Studded football boots designed for grip, quick turns and confident play."),
    make("sg003","CourtRise Basketball Shoes","Footwear","Basketball Shoes","HoopWorks","Basketball",3599,4299,4.8,["UK 7","UK 8","UK 9","UK 10"],"BB","Supportive court shoes with a stable base and responsive cushioning."),
    make("sg004","FlexTrain Training Shoes","Footwear","Training Shoes","PaceLab","Gym",2499,2999,4.4,["UK 6","UK 7","UK 8","UK 9"],"TR","Versatile training shoes for strength sessions, circuits and daily workouts."),
    make("sg005","StreetForm Casual Sneakers","Footwear","Casual Sneakers","NorthPeak","Lifestyle",1999,2499,4.3,["UK 7","UK 8","UK 9","UK 10"],"SN","Clean everyday sneakers with a comfortable footbed and durable outsole."),
    make("sg006","Club Match Football Jersey","Apparel","Jerseys & Kits","FieldCore","Football",1299,1599,4.6,["S","M","L","XL"],"JER","Breathable match jersey with a relaxed athletic fit and moisture-managing fabric."),
    make("sg007","DryMove Training T-Shirt","Apparel","Training Tops","PaceLab","Gym",799,999,4.5,["S","M","L","XL"],"TEE","Quick-dry training top made for warm-ups, workouts and everyday movement."),
    make("sg008","CoreFlex Training Shorts","Apparel","Shorts & Pants","NorthPeak","Fitness",999,1299,4.4,["S","M","L","XL"],"SH","Lightweight shorts with an elastic waist and practical side pockets."),
    make("sg009","StormTrack Sports Hoodie","Apparel","Jackets & Hoodies","NorthPeak","Lifestyle",1899,2299,4.5,["S","M","L","XL"],"HD","Soft sports hoodie with an adjustable hood for warm-ups and cool evenings."),
    make("sg010","ActiveCompression Leggings","Apparel","Compression Wear","PaceLab","Running",1199,1499,4.2,["S","M","L","XL"],"CP","Stretch compression layer designed for supportive movement during training."),
    make("sg011","IronGrip Hex Dumbbell 5kg","Gym Equipment","Dumbbells & Kettlebells","IronForge","Gym",1499,1799,4.8,["One Size"],"5KG","Single hex dumbbell with a textured grip and a durable coated finish."),
    make("sg012","PowerBell Kettlebell 8kg","Gym Equipment","Dumbbells & Kettlebells","IronForge","Gym",2199,2599,4.7,["One Size"],"8KG","Balanced kettlebell for swings, squats, carries and full-body strength work."),
    make("sg013","Resistance Band Set","Gym Equipment","Resistance Bands","FlexForm","Fitness",699,899,4.6,["One Size"],"BAND","Multi-resistance band set for mobility, warm-ups and strength training."),
    make("sg014","AlignGrip Yoga Mat","Gym Equipment","Yoga Mats","FlexForm","Yoga",999,1299,4.5,["One Size"],"YOGA","Textured non-slip exercise mat for yoga, stretching and floor workouts."),
    make("sg015","HomeLift Workout Bench","Gym Equipment","Bench Press","IronForge","Gym",5999,6999,4.4,["One Size"],"BENCH","Sturdy adjustable workout bench for home strength-training routines."),
    make("sg016","DoorFit Pull-up Bar","Gym Equipment","Pull-up Bars","IronForge","Gym",1799,2199,4.3,["One Size"],"PULL","Compact doorway pull-up bar for upper-body and core exercises."),
    make("sg017","MatchDay Football Size 5","Team Sports & Accessories","Footballs & Basketballs","FieldCore","Football",899,1099,4.6,["One Size"],"BALL","Durable size 5 football for training sessions and recreational matches."),
    make("sg018","ProBounce Basketball","Team Sports & Accessories","Footballs & Basketballs","HoopWorks","Basketball",1199,1499,4.7,["One Size"],"BBALL","Textured basketball designed for dependable grip on indoor and outdoor courts."),
    make("sg019","WillowStrike Cricket Bat","Team Sports & Accessories","Cricket Bats & Balls","Boundary","Cricket",2499,2999,4.5,["One Size"],"BAT","Practice cricket bat with a balanced pick-up for recreational play."),
    make("sg020","SpinCore Tennis Racket","Team Sports & Accessories","Tennis Rackets","CourtLine","Tennis",2899,3499,4.4,["One Size"],"TENNIS","All-round tennis racket built for comfortable handling and controlled shots."),
    make("sg021","Sprint Utility Sports Bag","Team Sports & Accessories","Sports Bags","NorthPeak","Fitness",1399,1699,4.6,["One Size"],"BAG","Roomy sports bag with multiple compartments for kit and essentials."),
    make("sg022","GuardPro Shin Guards","Team Sports & Accessories","Protective Gear","FieldCore","Football",599,799,4.2,["S","M","L"],"GUARD","Lightweight protective shin guards with secure adjustable straps.")
  ];
  return {products, categories:["Footwear","Apparel","Gym Equipment","Team Sports & Accessories"], brands:[...new Set(products.map(p=>p.brand))], sports:[...new Set(products.map(p=>p.sport))]};
})();
