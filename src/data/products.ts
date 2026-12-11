export type Product = {
  id:string; slug:string; name:string; category:string; price:number; rating:number;
  description:string; detail:string; visual:string; tone:string;
};
export const categories = ["All","Tech","Desk","Travel","Everyday"];
export const products:Product[] = [
 {id:"sample-01",slug:"studio-wireless-headphones",name:"Studio Wireless Headphones",category:"Tech",price:68,rating:4.8,description:"A comfortable everyday listening concept.",detail:"A sample concept for a personal audio product. Battery life, codecs, connectivity, compatibility and actual availability have not been verified.",visual:"◖",tone:"lavender"},
 {id:"sample-02",slug:"arc-desk-lamp",name:"Arc Desk Lamp",category:"Desk",price:42,rating:4.7,description:"A warm visual anchor for a focused workspace.",detail:"A sample lighting concept. Materials, dimensions, brightness, power requirements and certifications are not confirmed.",visual:"◒",tone:"peach"},
 {id:"sample-03",slug:"fold-laptop-stand",name:"Fold Laptop Stand",category:"Tech",price:34,rating:4.9,description:"A minimal stand concept for a flexible desk.",detail:"A sample workspace accessory. Device compatibility, dimensions and weight capacity have not been verified.",visual:"⌑",tone:"sage"},
 {id:"sample-04",slug:"daily-notebook-set",name:"Daily Notebook Set",category:"Everyday",price:18,rating:4.6,description:"A simple paper set for notes, plans and ideas.",detail:"A sample stationery listing. Page count, paper weight, dimensions and actual contents are not confirmed.",visual:"▤",tone:"butter"},
 {id:"sample-05",slug:"weekend-travel-organizer",name:"Weekend Travel Organizer",category:"Travel",price:26,rating:4.8,description:"A compact organization concept for short trips.",detail:"A sample travel accessory. Capacity, fabric, dimensions and water resistance are not verified.",visual:"▱",tone:"sky"},
 {id:"sample-06",slug:"magnetic-car-mount",name:"Magnetic Car Mount",category:"Everyday",price:22,rating:4.5,description:"A tidy dashboard accessory concept.",detail:"A sample dashboard phone-holder listing. Vehicle fit, mounting method and device compatibility have not been verified.",visual:"◎",tone:"rose"}
];
