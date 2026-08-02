//////// VCR GLITCH SLR (select layer range) 
// X and Y faders select Start and End effected layer range
// X > Y -> off 

// set layers in vcr_layers[] 

let vcr_layers = [];
let start = Math.round( 5 * effect_x);
let end = Math.round( 5 * effect_y);

if(start<end){
for (let i = start; i <= end; i++) {
  		vcr_layers.push(i); 
}
}

// VCR MODE

let glitchX = lfo(0.0, 0.6 , 4.7).saw();
let glitchY = lfo(0.0, 1.0 , 6.1).saw();
let scanX =   lfo(0.3, 0.9 , 5.0).saw();
let scanY =   lfo(0.0, 0.2 , 3.1).sin();
let invertX = lfo(0.0, 0.2 , 4.3).sin();
let invertY = lfo(0.0, 0.1 , 6.9).sin();
let noiseX =  lfo(0.0, 0.3 , 2.7).sin();
let noiseY =  lfo(0.7, 1.0 , 1.3).sin();

let snowX =   lfo(0.0, 0.6 , 2.7).square();
let snowY =   lfo(0.0, 0.2 , 1.3).square();

setValues("Glitch Lines", vcr_layers , glitchX, glitchY);
setValues("Scan Lines", vcr_layers , scanX, scanY);
setValues("Invert v2", vcr_layers , invertX, invertY);
setValues("Noise Warp", vcr_layers , noiseX, noiseY);
setValues("Pixel Strobe Black", vcr_layers , snowX, snowY);
setValues("Pixel Strobe White", vcr_layers , snowX, snowY);