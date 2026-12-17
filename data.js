// Built by @frenkiofficial — https://github.com/frenkiofficial
const PICK_DATA = {
  orders: [
    { id:"ORD-3101", customer:"Maya Chen", due:"11:00", priority:"Normal" },
    { id:"ORD-3102", customer:"Jordan Lee", due:"12:30", priority:"High" },
    { id:"ORD-3103", customer:"Priya Nair", due:"14:00", priority:"Normal" },
    { id:"ORD-3104", customer:"Sam Ortiz", due:"15:30", priority:"Normal" }
  ],
  lines: [
    { id:"L1", order:"ORD-3101", sku:"TSH-WHT-M", item:"White T-Shirt (M)", shelf:"A1-03", qty:2, picked:true },
    { id:"L2", order:"ORD-3101", sku:"DRS-FLR-S", item:"Floral Midi Dress (S)", shelf:"A2-07", qty:1, picked:true },
    { id:"L3", order:"ORD-3101", sku:"BAG-CNV-01", item:"Canvas Tote Bag", shelf:"B1-02", qty:1, picked:false },
    { id:"L4", order:"ORD-3102", sku:"SHO-RUN-42", item:"Running Shoes (42)", shelf:"C3-11", qty:1, picked:true },
    { id:"L5", order:"ORD-3102", sku:"SOC-3PK-BLK", item:"Black Socks 3-Pack", shelf:"C3-12", qty:3, picked:false },
    { id:"L6", order:"ORD-3102", sku:"CAP-NVY-01", item:"Navy Cap", shelf:"C1-05", qty:2, picked:false },
    { id:"L7", order:"ORD-3103", sku:"CER-MUG-SET", item:"Ceramic Mug Set", shelf:"D2-04", qty:2, picked:false },
    { id:"L8", order:"ORD-3103", sku:"CND-VAN-08", item:"Vanilla Candle", shelf:"D2-09", qty:4, picked:false },
    { id:"L9", order:"ORD-3103", sku:"BOX-GFT-M", item:"Gift Box (M)", shelf:"D4-01", qty:2, picked:false },
    { id:"L10", order:"ORD-3104", sku:"JKT-DNM-L", item:"Denim Jacket (L)", shelf:"A4-06", qty:1, picked:false },
    { id:"L11", order:"ORD-3104", sku:"BLT-LTH-BRN", item:"Leather Belt (Brown)", shelf:"B2-08", qty:1, picked:false },
    { id:"L12", order:"ORD-3104", sku:"SCF-WOL-GRY", item:"Wool Scarf (Grey)", shelf:"B2-10", qty:2, picked:false }
  ],
  urgent: { id:"L13", order:"ORD-3102", sku:"GLV-RUN-BLK", item:"Running Gloves (Black)", shelf:"C3-13", qty:1, picked:false }
};
