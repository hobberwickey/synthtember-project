//VCR GLITCH 
//INTENSITY DRIVEN BY EFFECT_X


// set layers in vcr_layers[]
let vcr_layers = [0, 1, 2, 3, 4, 5];

// VCR MODE

let glitchX = lfo(0.0, 0.6, 4.7).saw();
let glitchY = lfo(0.0, 1.0, 6.1).saw();

let scanX = lfo(0.3, 0.9, 5.0).saw();
let scanY = lfo(0.0, 0.2, 3.1).sin();

let invertX = lfo(0.0, 0.2, 4.3).sin();
let invertY = lfo(0.0, 0.1, 6.9).sin();

let noiseX = lfo(0.0, 0.3, 2.7).sin();
let noiseY = lfo(0.7, 1.0, 1.3).sin();

setValues("Glitch Lines", vcr_layers, glitchX * effect_x, glitchY * effect_x);
setValues("Scan Lines", vcr_layers, scanX * effect_x, scanY * effect_x);
setValues("Invert Color", vcr_layers, invertX * effect_x, invertY * effect_x);
setValues("Noise Warp", vcr_layers, noiseX * effect_x, noiseY * effect_x);