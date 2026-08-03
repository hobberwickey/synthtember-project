//MAGNETIC STORM xX

// set layers in vcr_layers[]

let vcr_layers = [0, 1, 2, 3, 4, 5];


let isON = lfo(0, 1, 5).sin();

// SNOW

let snowX = lfo(0.1, 0.7, 2.7).tri() * isON;
let snowY = lfo(0.1, 0.15, 1.3).tri() * isON;
let shift = lfo(0, 0.01, 0.07).saw()*isON;
let CAx = lfo(0.0, 0.05, 5.0).sin();

setValues("Chromatic Aberration", vcr_layers, CAx* effect_x, CAx* effect_x);

setValues("Pixel Strobe Black", vcr_layers, snowX-0.01* effect_x, snowY-0.01* effect_x);
setValues("Pixel Strobe White", vcr_layers, snowX+0.01* effect_x, snowY+0.01* effect_x);

// setValues("t_Sine", vcr_layers, shift, shift);
setValues("Shift", vcr_layers, shift* effect_x, 0);