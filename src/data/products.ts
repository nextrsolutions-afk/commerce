export type Product = { id:string; name:string; category:string; price:number; rating:number; description:string; visual:string; tone:string };
export const categories = ["All","Tech","Desk","Travel","Everyday"];
export const products:Product[] = [
 {id:"sample-01",name:"Studio Wireless Headphones",category:"Tech",price:68,rating:4.8,description:"A comfortable everyday listening concept.",visual:"◖",tone:"lavender"},
 {id:"sample-02",name:"Arc Desk Lamp",category:"Desk",price:42,rating:4.7,description:"A warm visual anchor for a focused workspace.",visual:"◒",tone:"peach"},
 {id:"sample-03",name:"Fold Laptop Stand",category:"Tech",price:34,rating:4.9,description:"A minimal stand concept for a flexible desk.",visual:"⌑",tone:"sage"},
 {id:"sample-04",name:"Daily Notebook Set",category:"Everyday",price:18,rating:4.6,description:"A simple paper set for notes, plans and ideas.",visual:"▤",tone:"butter"},
 {id:"sample-05",name:"Weekend Travel Organizer",category:"Travel",price:26,rating:4.8,description:"A compact organization concept for short trips.",visual:"▱",tone:"sky"},
 {id:"sample-06",name:"Magnetic Car Mount",category:"Everyday",price:22,rating:4.5,description:"A tidy dashboard accessory concept.",visual:"◎",tone:"rose"}
];
