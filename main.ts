let consigne = 0
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate9600)
loops.everyInterval(1000, function () {
    consigne = pins.analogReadPin(AnalogPin.P0)
    serial.writeLine("" + (consigne))
})
