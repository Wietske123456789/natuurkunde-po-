input.onButtonPressed(Button.A, function () {
    drempel += -5
    basic.showNumber(drempel)
})
input.onButtonPressed(Button.B, function () {
    drempel += 5
    basic.showNumber(drempel)
})
let Tempratuur = 0
let drempel = 0
drempel = 20
basic.forever(function () {
    Tempratuur = pins.analogReadPin(AnalogPin.P0)
    basic.showNumber(Tempratuur)
    if (Tempratuur > drempel) {
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
})
basic.forever(function () {
    while (0 < 0) {
    	
    }
})
